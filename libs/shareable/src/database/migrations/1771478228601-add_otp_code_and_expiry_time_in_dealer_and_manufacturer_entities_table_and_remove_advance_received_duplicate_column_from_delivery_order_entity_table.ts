import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOtpCodeAndExpiryTimeInDealerAndManufacturerEntitiesTableAndRemoveAdvanceReceivedDuplicateColumnFromDeliveryOrderEntityTable1771478228601 implements MigrationInterface {
  name =
    'AddOtpCodeAndExpiryTimeInDealerAndManufacturerEntitiesTableAndRemoveAdvanceReceivedDuplicateColumnFromDeliveryOrderEntityTable1771478228601';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`DLR_SCHT\` DROP COLUMN \`ADV_RCVD\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`OTP_CODE\` char(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`OTP_EXPR_AT\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`OTP_CODE\` char(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`OTP_EXPR_AT\` datetime NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`OTP_EXPR_AT\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`OTP_CODE\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`OTP_EXPR_AT\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`OTP_CODE\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_SCHT\` ADD \`ADV_RCVD\` tinyint NOT NULL DEFAULT '0'`,
    );
  }
}
