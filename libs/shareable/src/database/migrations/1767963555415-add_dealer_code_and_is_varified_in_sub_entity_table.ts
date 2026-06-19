import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDealerCodeAndIsVarifiedInSubEntityTable1767963555415 implements MigrationInterface {
  name = 'AddDealerCodeAndIsVarifiedInSubEntityTable1767963555415';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`SUBS_MAST\` ADD \`IS_VERIFIED\` tinyint NOT NULL DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`SUBS_MAST\` CHANGE \`DLR_CODES\` \`DLR_CODES\` text NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`SUBS_MAST\` CHANGE \`DLR_CODES\` \`DLR_CODES\` text NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`SUBS_MAST\` DROP COLUMN \`IS_VERIFIED\``,
    );
  }
}
