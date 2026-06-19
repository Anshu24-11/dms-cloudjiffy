import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddAccountLedgerEntityTable1768809870439 implements MigrationInterface {
  name = 'AddAccountLedgerEntityTable1768809870439';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`ACC_CRDR\` (\`ID\` varchar(50) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`CMP_CODE\` varchar(6) NOT NULL, \`BRN_CODE\` char(3) NULL, \`TRN_CODE\` varchar(16) NOT NULL, \`TRN_SRNO\` char(2) NOT NULL, \`VOU_TYPE\` varchar(6) NULL, \`USR_CODE\` varchar(6) NULL, \`LED_CODE\` char(6) NOT NULL, \`BOK_CODE\` char(6) NULL, \`DBT_AMNT\` decimal(18,2) NOT NULL DEFAULT '0.00', \`CRD_AMNT\` decimal(18,2) NOT NULL DEFAULT '0.00', \`TRN_NARR\` text NULL, \`BIL_NMBR\` varchar(25) NULL, \`CHQ_NMBR\` varchar(20) NULL, \`LHD_CODE\` char(4) NULL, \`TRN_DATE\` date NOT NULL, \`CMP_NAME\` varchar(150) NULL, \`CMP_ADDR\` varchar(300) NULL, \`CMP_GSTN\` varchar(15) NULL, \`CMP_PHON\` varchar(50) NULL, \`LED_NAME\` varchar(150) NULL, \`BOK_NAME\` varchar(150) NULL, \`LHD_NAME\` varchar(100) NULL, \`GRP_NAME\` varchar(100) NULL, \`GRP_CODE\` varchar(6) NULL, \`LED_ADDR\` varchar(300) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`ACC_CRDR\``);
  }
}
