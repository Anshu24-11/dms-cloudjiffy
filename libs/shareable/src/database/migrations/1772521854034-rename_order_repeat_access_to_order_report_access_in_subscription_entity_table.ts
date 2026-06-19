import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameOrderRepeatAccessToOrderReportAccessInSubscriptionEntityTable1772521854034 implements MigrationInterface {
  name =
    'RenameOrderRepeatAccessToOrderReportAccessInSubscriptionEntityTable1772521854034';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `UPDATE \`SUBS_MAST\` SET \`SUBS_PRMISN\` = JSON_SET(JSON_REMOVE(\`SUBS_PRMISN\`, '$.orderRepeatAccess'), '$.orderReportAccess', JSON_EXTRACT(\`SUBS_PRMISN\`, '$.orderRepeatAccess')) WHERE JSON_CONTAINS_PATH(\`SUBS_PRMISN\`, 'one', '$.orderRepeatAccess')`,
    );

    await queryRunner.query(
      `UPDATE \`DEALER_REQUEST\` SET \`DLR_PRMISN\` = JSON_SET(JSON_REMOVE(\`DLR_PRMISN\`, '$.orderRepeatAccess'), '$.orderReportAccess', JSON_EXTRACT(\`DLR_PRMISN\`, '$.orderRepeatAccess')) WHERE \`DLR_PRMISN\` IS NOT NULL AND JSON_CONTAINS_PATH(\`DLR_PRMISN\`, 'one', '$.orderRepeatAccess')`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `UPDATE \`SUBS_MAST\` SET \`SUBS_PRMISN\` = JSON_SET(JSON_REMOVE(\`SUBS_PRMISN\`, '$.orderReportAccess'), '$.orderRepeatAccess', JSON_EXTRACT(\`SUBS_PRMISN\`, '$.orderReportAccess')) WHERE JSON_CONTAINS_PATH(\`SUBS_PRMISN\`, 'one', '$.orderReportAccess')`,
    );

    await queryRunner.query(
      `UPDATE \`DEALER_REQUEST\` SET \`DLR_PRMISN\` = JSON_SET(JSON_REMOVE(\`DLR_PRMISN\`, '$.orderReportAccess'), '$.orderRepeatAccess', JSON_EXTRACT(\`DLR_PRMISN\`, '$.orderReportAccess')) WHERE \`DLR_PRMISN\` IS NOT NULL AND JSON_CONTAINS_PATH(\`DLR_PRMISN\`, 'one', '$.orderReportAccess')`,
    );
  }
}
