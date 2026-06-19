import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveActionLogIdsArrayAndChangeActionLogCmpIdForeignKeyProblemInCompalintAndActionLogEntitiesTables1771247353308 implements MigrationInterface {
  name =
    'RemoveActionLogIdsArrayAndChangeActionLogCmpIdForeignKeyProblemInCompalintAndActionLogEntitiesTables1771247353308';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` DROP FOREIGN KEY \`FK_fd3d18a86e61f45e58e362f6373\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT\` DROP COLUMN \`ACTION_LOG_IDS\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` ADD CONSTRAINT \`FK_f3eca6eea12efce7b3a3675f4fe\` FOREIGN KEY (\`CMP_ID\`) REFERENCES \`COMPLAINT\`(\`ID\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` DROP FOREIGN KEY \`FK_f3eca6eea12efce7b3a3675f4fe\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT\` ADD \`ACTION_LOG_IDS\` text NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` ADD CONSTRAINT \`FK_fd3d18a86e61f45e58e362f6373\` FOREIGN KEY (\`ID\`) REFERENCES \`COMPLAINT\`(\`ID\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
