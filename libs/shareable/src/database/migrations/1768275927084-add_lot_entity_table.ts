import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddLotEntityTable1768275927084 implements MigrationInterface {
  name = 'AddLotEntityTable1768275927084';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`LOT_MAST\` (\`ID\` varchar(40) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`LOT_NMBR\` varchar(25) NOT NULL, \`ITM_CODE\` char(5) NOT NULL, \`IS_ACTIVE\` tinyint NULL DEFAULT 1, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`LOT_MAST\``);
  }
}
