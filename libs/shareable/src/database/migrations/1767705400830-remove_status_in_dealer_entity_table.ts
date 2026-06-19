import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveStatusInDealerEntityTable1767705400830 implements MigrationInterface {
  name = 'RemoveStatusInDealerEntityTable1767705400830';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`DLR_STATUS\``,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`DLR_STATUS\` enum ('pending', 'approved', 'rejected') NOT NULL`,
    );
  }
}
