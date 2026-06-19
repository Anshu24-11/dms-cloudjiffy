import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddPaymentTermEntityTable1768277454635 implements MigrationInterface {
  name = 'AddPaymentTermEntityTable1768277454635';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`PAY_TERM\` (\`ID\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`PAY_CODE\` int NULL, \`PAY_NAME\` varchar(15) NULL, \`PAY_PERC\` decimal(9,2) NULL, \`PAY_TYPE\` char(1) NULL, \`DUE_DAYS\` int NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`PAY_TERM\``);
  }
}
