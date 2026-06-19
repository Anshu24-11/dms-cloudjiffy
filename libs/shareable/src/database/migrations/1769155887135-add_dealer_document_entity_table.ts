import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDealerDocumentEntityTable1769155887135 implements MigrationInterface {
  name = 'AddDealerDocumentEntityTable1769155887135';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`DOC_PRINT\` (\`ID\` varchar(255) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`CMP_CODE\` varchar(4) NOT NULL, \`BRN_CODE\` char(2) NOT NULL, \`TRN_CODE\` char(14) NOT NULL, \`BIL_DATE\` datetime NULL, \`BIL_NMBR\` varchar(20) NULL, \`LED_CODE\` char(6) NULL, \`BOK_CODE\` char(6) NULL, \`BIL_PCES\` int NULL, \`BIL_QNTY\` decimal(18,3) NULL, \`BIL_NETA\` decimal(18,2) NULL, \`LED_NAME\` varchar(250) NULL, \`BOK_NAME\` varchar(100) NULL, \`DOC_TYPE\` enum ('sales_invoice', 'sales_return', 'credit_note', 'debit_note') NULL, \`CUS_CODE\` varchar(6) NULL, \`LED_PHON\` varchar(15) NULL, \`DOC_NAME\` varchar(50) NULL, \`BIL_FILE\` varchar(45) NULL, \`GST_NMBR\` varchar(16) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`DOC_PRINT\``);
  }
}
