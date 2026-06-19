import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDealerOrderManagementEntityTable1768299263352 implements MigrationInterface {
  name = 'AddDealerOrderManagementEntityTable1768299263352';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`DLR_ORDR\` (\`ID\` varchar(40) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`CUS_CODE\` varchar(6) NOT NULL, \`ORD_NMBR\` varchar(20) NOT NULL, \`ORD_DATE\` date NOT NULL, \`ITM_CODE\` char(5) NOT NULL, \`ITM_LOTN\` varchar(20) NOT NULL, \`ITM_GRAD\` varchar(15) NOT NULL, \`SUB_GCOD\` int NOT NULL, \`ITM_PCES\` int NOT NULL, \`ITM_QNTY\` decimal(18,3) NOT NULL, \`COP_PCES\` int NOT NULL, \`ITM_RATE\` decimal(18,2) NOT NULL, \`MRP_RATE\` decimal(18,2) NOT NULL, \`ITM_AMNT\` decimal(18,2) NOT NULL, \`ENT_DATE\` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, \`ORD_STAT\` char(1) NOT NULL, \`APP_DATE\` datetime NULL, \`ORD_REMA\` text NOT NULL, \`ORD_NMB1\` int NOT NULL, \`GRP_CODE\` char(6) NULL, \`ADR_CODE\` varchar(6) NULL, \`ORD_REFN\` varchar(20) NULL, \`APP_STAT\` char(1) NULL, \`APP_BYNM\` varchar(50) NULL, \`APP_QNTY\` decimal(18,3) NOT NULL, \`AGE_PERC\` decimal(18,2) NULL DEFAULT '0.00', \`ITM_DEGN\` varchar(20) NULL, \`ITM_COLN\` varchar(20) NULL, \`SHD_NAME\` varchar(50) NULL, \`BEM_ENDS\` int NULL, \`BEM_WDTH\` decimal(18,2) NULL, \`BEM_LNTH\` decimal(18,2) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`DLR_ORDR\``);
  }
}
