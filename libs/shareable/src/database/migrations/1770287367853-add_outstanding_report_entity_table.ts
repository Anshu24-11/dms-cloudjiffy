import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOutstandingReportEntityTable1770287367853 implements MigrationInterface {
  name = 'AddOutstandingReportEntityTable1770287367853';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`RPT_OS\` (\`ID\` varchar(50) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`CMP_CODE\` varchar(10) NULL, \`BRN_CODE\` char(2) NULL, \`TRN_CODE\` varchar(14) NULL, \`BIL_DATE\` date NULL, \`BIL_NMBR\` varchar(20) NULL, \`BIL_NETA\` decimal(18,2) NULL, \`DUE_DAYS\` int NULL, \`DUE_DATE\` date NULL, \`TOT_RAMT\` decimal(18,2) NULL, \`BALANCE\` decimal(18,2) NULL, \`CUS_CODE\` varchar(6) NULL, \`EMP_NAME\` varchar(50) NULL, \`LED_NAME\` varchar(50) NULL, \`ARE_NAME\` varchar(50) NULL, \`AGE_NAME\` varchar(50) NULL, \`GRP_NAME\` varchar(50) NULL, \`LED_PHON\` varchar(13) NULL, \`AGE_PHON\` varchar(13) NULL, \`CMP_ALIS\` varchar(30) NULL, \`OFF_ADDR\` varchar(250) NULL, \`DLY_NAME\` varchar(150) NULL, \`DLY_ADDR\` varchar(250) NULL, \`SAL_MANS\` varchar(50) NULL, \`BIL_QNTY\` decimal(18,2) NULL, \`INT_RATE\` decimal(18,2) NULL, \`GST_NMBR\` varchar(15) NULL, \`LED_CODE\` varchar(20) NULL, \`ITM_DEGN\` varchar(40) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`RPT_OS\``);
  }
}
