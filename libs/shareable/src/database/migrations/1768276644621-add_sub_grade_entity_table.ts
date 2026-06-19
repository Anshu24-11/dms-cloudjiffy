import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSubGradeEntityTable1768276644621 implements MigrationInterface {
  name = 'AddSubGradeEntityTable1768276644621';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`SUB_GRAD\` (\`ID\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`SUB_GCOD\` int NOT NULL, \`GRD_NAME\` varchar(6) NOT NULL, \`GRD_CODE\` varchar(15) NULL, \`GRD_STWT\` decimal(18,3) NULL, \`GRD_ENWT\` decimal(18,3) NULL, \`RAT_DIFF\` decimal(18,2) NULL, \`IDX_DISP\` int NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`SUB_GRAD\``);
  }
}
