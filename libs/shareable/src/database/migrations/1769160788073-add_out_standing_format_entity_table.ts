import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOutStandingFormatEntityTable1769160788073 implements MigrationInterface {
  name = 'AddOutStandingFormatEntityTable1769160788073';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`OUTSTANDING_FORMAT\` (\`ID\` varchar(36) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`DLR_CODE\` varchar(50) NOT NULL, \`FMT_NAME\` varchar(100) NOT NULL, \`FMT_COLS\` json NOT NULL, \`GRP_COLS\` json NULL, \`IS_DEFAULT\` tinyint NOT NULL DEFAULT 0, \`IS_ACTIVE\` tinyint NOT NULL DEFAULT 1, \`CREATED_BY\` varchar(100) NULL, \`UPDATED_BY\` varchar(100) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`OUTSTANDING_FORMAT\``);
  }
}
