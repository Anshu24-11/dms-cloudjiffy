import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDeliveryOrderEntityTable1768302277124 implements MigrationInterface {
  name = 'AddDeliveryOrderEntityTable1768302277124';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`DLR_SCHT\` (\`ID\` varchar(40) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`BIL_DATE\` datetime NOT NULL, \`BIL_NMBR\` varchar(20) NOT NULL, \`GRP_CODE\` char(4) NULL, \`ADR_CODE\` varchar(6) NULL, \`ITM_CODE\` char(5) NULL, \`ORD_NMBR\` varchar(20) NULL, \`ORD_DATE\` datetime NULL, \`SCH_QNTY\` decimal(18,3) NULL, \`SCH_PCES\` int NULL, \`ORD_ID\` int NULL, \`ORD_RATE\` decimal(18,2) NULL, \`LOT_NMBR\` varchar(45) NULL, \`ITM_GRAD\` varchar(15) NULL, \`ITM_RATE\` decimal(18,2) NULL, \`SUB_GCOD\` int NULL, \`PAY_CODE\` int NULL, \`COM_REQD\` tinyint NULL, \`APP_DATE\` datetime NULL, \`APP_BYNM\` varchar(50) NULL, \`APP_QNTY\` decimal(18,3) NULL DEFAULT '0.000', \`APP_REMA\` text NULL, \`BIL_REMA\` text NULL, \`PDS_COMP\` char(4) NULL, \`PDS_BRAN\` char(2) NULL, \`PDS_TRAN\` char(14) NULL, \`PDS_QNTY\` decimal(18,3) NULL DEFAULT '0.000', \`BIL_NMB1\` int NULL, \`CLN_NMBR\` varchar(20) NULL, \`CLN_DATE\` datetime NULL, \`DSP_QNTY\` decimal(18,3) NULL DEFAULT '0.000', \`EWY_NMBR\` varchar(20) NULL, \`EWY_DATE\` date NULL, \`VEH_NMBR\` varchar(20) NULL, \`LRN_NMBR\` varchar(20) NULL, \`LRN_DATE\` datetime NULL, \`EIN_NMBR\` varchar(100) NULL, \`CUS_CODE\` varchar(6) NOT NULL, \`BAS_RATE\` decimal(18,4) NULL DEFAULT '0.0000', \`MRP_RATE\` decimal(18,4) NULL DEFAULT '0.0000', \`SCH_RATE\` decimal(18,4) NULL DEFAULT '0.0000', \`APP_STAT\` varchar(1) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`DLR_SCHT\``);
  }
}
