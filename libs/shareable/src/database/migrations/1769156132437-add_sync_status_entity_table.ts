import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSyncStatusEntityTable1769156132437 implements MigrationInterface {
  name = 'AddSyncStatusEntityTable1769156132437';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`SYNC_STATUS\` (\`ID\` varchar(36) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`TBL_NAME\` varchar(50) NOT NULL, \`LAST_SYNC\` datetime NULL, \`SYNC_STATUS\` varchar(20) NULL, \`REMARKS\` text NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`SYNC_STATUS\``);
  }
}
