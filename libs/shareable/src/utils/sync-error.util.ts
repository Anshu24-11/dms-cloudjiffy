import { getMetadataStorage } from 'class-validator';
import { QueryFailedError } from 'typeorm';
import { FormattedValidationError } from '@shareable/interface';
import { ValidationErrorFormatter } from './validation-error.util';

export interface SyncFailureResponse {
  status: 0;
  data: '';
  error: string;
  errors: FormattedValidationError[];
}

export interface BuildSyncColumnMapOptions {
  /** Row identifier field on the nested data DTO, e.g. ITM_CODE */
  identifierField: string;
  /** Request-level manufacturer field; maps DB column MNF_CODE */
  manufacturerField?: string;
}

export interface ParseBulkUpsertErrorOptions extends BuildSyncColumnMapOptions {
  /** Resolve row identifier from 0-based data array index */
  getIdentifier?: (index: number) => string | undefined;
  /** Nested sync data DTO class — builds column map from validated properties */
  itemDataDtoClass?: new () => object;
  /** Manual override when column mapping is non-standard */
  columnToFieldMap?: Record<string, string>;
}

/** Read validated property names from a sync nested data DTO class. */
export function getSyncDtoFieldNames(
  itemDataDtoClass: new () => object,
): string[] {
  const metadatas = getMetadataStorage().getTargetValidationMetadatas(
    itemDataDtoClass,
    '',
    false,
    false,
  );

  return [...new Set(metadatas.map((metadata) => metadata.propertyName))];
}

/**
 * Build DB column → API field map from sync nested data DTO.
 * Convention: DTO property names match DB column names (ITM_CODE, ADR_CODE, …).
 * Also maps ID → identifierField and MNF_CODE → cloud_code (or manufacturerField).
 */
export function buildColumnToFieldMapFromSyncDto(
  itemDataDtoClass: new () => object,
  options: BuildSyncColumnMapOptions,
): Record<string, string> {
  const map: Record<string, string> = {};

  for (const field of getSyncDtoFieldNames(itemDataDtoClass)) {
    map[field] = field;
  }

  map.ID = options.identifierField;
  map.MNF_CODE = options.manufacturerField ?? 'cloud_code';

  return map;
}

export function getSyncErrorMessage(error: unknown): string {
  if (error instanceof QueryFailedError) {
    const driverError = error.driverError as { sqlMessage?: string };
    return (
      driverError?.sqlMessage || error.message || 'Database operation failed'
    );
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
}

/**
 * Parse a single bulk upsert failure into structured sync errors.
 * MySQL multi-row statements include "at row N" (1-based) and often the column name.
 * No extra DB round-trips — one failed bulk call is enough to build the response.
 */
export function parseBulkUpsertError(
  error: unknown,
  options: ParseBulkUpsertErrorOptions,
): FormattedValidationError[] {
  const message = getSyncErrorMessage(error);
  const rowMatch = message.match(/at row (\d+)/i);
  const columnMatch = message.match(/column '([^']+)'/i);

  const mysqlRow = rowMatch ? parseInt(rowMatch[1], 10) : undefined;
  const index =
    mysqlRow !== undefined && mysqlRow > 0 ? mysqlRow - 1 : undefined;

  const columnToFieldMap =
    options.columnToFieldMap ??
    (options.itemDataDtoClass
      ? buildColumnToFieldMapFromSyncDto(options.itemDataDtoClass, options)
      : undefined);

  const apiField =
    columnMatch?.[1] && columnToFieldMap?.[columnMatch[1]]
      ? columnToFieldMap[columnMatch[1]]
      : columnMatch?.[1];

  const field =
    index !== undefined && apiField
      ? `data[${index}].${apiField}`
      : index !== undefined
        ? `data[${index}]`
        : 'sync';

  const identifier =
    index !== undefined && options.getIdentifier
      ? options.getIdentifier(index)
      : undefined;

  return [
    {
      field,
      message,
      ...(index !== undefined ? { index } : {}),
      ...(identifier ? { identifier } : {}),
    },
  ];
}

export function buildSyncErrorResponse(
  errors: FormattedValidationError[],
  identifierField?: string,
): SyncFailureResponse {
  const formatter = new ValidationErrorFormatter(
    identifierField ? { identifierField } : {},
  );

  return {
    status: 0,
    data: '',
    error: formatter.buildErrorMessage(errors),
    errors,
  };
}
