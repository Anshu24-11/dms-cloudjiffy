import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddGradeEntityTable1768276280665 implements MigrationInterface {
  name = 'AddGradeEntityTable1768276280665';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`GRD_MAST\` (\`ID\` varchar(30) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`GRD_CODE\` varchar(15) NOT NULL, \`GRD_NAME\` varchar(20) NOT NULL, \`IDX_DISP\` int NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`GRD_MAST\``);
  }
}
