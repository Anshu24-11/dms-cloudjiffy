import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddLedMasterDatabaseEntityTable1773648877380 implements MigrationInterface {
  name = 'AddLedMasterDatabaseEntityTable1773648877380';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`LED_MAST\` (\`ID\` varchar(50) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`LED_CODE\` char(6) NOT NULL, \`LED_NAME\` varchar(50) NOT NULL, \`LHD_CODE\` char(2) NOT NULL, \`OFF_ADDR\` varchar(250) NOT NULL, \`GST_NMBR\` varchar(15) NULL, \`LED_PANN\` varchar(10) NULL, \`GRP_CODE\` varchar(4) NULL, \`CRE_DAYS\` int NULL, \`CRE_LIMI\` decimal(18,2) NULL, \`EMA_ADDR\` varchar(50) NULL, \`CON_PERS\` varchar(50) NULL, \`ARE_CODE\` char(4) NULL, \`MOB_NMBR\` varchar(40) NULL, \`OFF_NMBR\` varchar(40) NULL, \`EMP_CODE\` int NULL, \`FLD_NAME\` varchar(25) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`LED_MAST\``);
  }
}
