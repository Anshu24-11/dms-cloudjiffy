import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddPriceListEntityTable1768277078528 implements MigrationInterface {
  name = 'AddPriceListEntityTable1768277078528';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`PRC_LIST\` (\`ID\` varchar(40) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`ITM_CODE\` char(5) NOT NULL, \`ITM_RATE\` decimal(18,2) NOT NULL, \`EFF_DATE\` datetime NOT NULL, \`ITM_GRAD\` varchar(10) NOT NULL, \`SUB_GCOD\` int NOT NULL, \`GRD_NAME\` varchar(40) NOT NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`PRC_LIST\``);
  }
}
