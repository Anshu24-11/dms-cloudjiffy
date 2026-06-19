import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDesignEntityTable1768275540210 implements MigrationInterface {
  name = 'AddDesignEntityTable1768275540210';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`DEG_MAST\` (\`ID\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`DEG_CODE\` int NOT NULL, \`DEG_DESC\` varchar(250) NOT NULL, \`DEG_RATE\` decimal(18,2) NULL, \`LST_DATE\` date NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`DEG_MAST\``);
  }
}
