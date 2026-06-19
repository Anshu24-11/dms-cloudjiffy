// formatColumns structure
export interface FormatColumn {
  key: string; // e.g., 'companyName', 'branchCode'
  label: string; // e.g., 'Company Name', 'Branch Code'
  sequence: number; // Order of column (1, 2, 3...)
}

// groupByColumns structure
export interface GroupByColumn {
  key: string; // e.g., 'companyName', 'branchCode'
  label: string; // e.g., 'Company Name', 'Branch Code'
  sequence: number; // Order of column (1, 2, 3...)
}
