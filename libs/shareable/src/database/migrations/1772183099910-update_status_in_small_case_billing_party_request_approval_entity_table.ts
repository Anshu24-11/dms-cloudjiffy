import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateStatusInSmallCaseBillingPartyRequestApprovalEntityTable1772183099910 implements MigrationInterface {
  name =
    'UpdateStatusInSmallCaseBillingPartyRequestApprovalEntityTable1772183099910';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` CHANGE \`APRVL_STAT\` \`APRVL_STAT\` enum ('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` CHANGE \`APRVL_STAT\` \`APRVL_STAT\` enum ('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING'`,
    );
  }
}
