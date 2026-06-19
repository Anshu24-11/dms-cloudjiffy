import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddWhatsappNumbersEmailVerificationAndPasswordChangedColumnsToManufacturerAndDealerEntityTables1777276203141 implements MigrationInterface {
  name =
    'AddWhatsappNumbersEmailVerificationAndPasswordChangedColumnsToManufacturerAndDealerEntityTables1777276203141';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`MNF_WANO_2\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`MNF_WANO_3\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`MNF_WANO_4\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`MNF_WANO_5\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`MNF_WANO_6\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`MNF_WANO_7\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`MNF_WANO_8\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`MNF_WANO_9\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`MNF_WANO_10\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`IS_EMAIL_VRFD\` tinyint NOT NULL DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`IS_PASS_CHNGD\` tinyint NOT NULL DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`EML_OTP_CODE\` char(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`EML_OTP_EXPR_AT\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`DLR_WANO_2\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`DLR_WANO_3\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`DLR_WANO_4\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`DLR_WANO_5\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`DLR_WANO_6\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`DLR_WANO_7\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`DLR_WANO_8\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`DLR_WANO_9\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`DLR_WANO_10\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`IS_EMAIL_VRFD\` tinyint NOT NULL DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`IS_PASS_CHNGD\` tinyint NOT NULL DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`EML_OTP_CODE\` char(6) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`EML_OTP_EXPR_AT\` datetime NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` MODIFY COLUMN \`MNF_WANO\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` MODIFY COLUMN \`DLR_WANO\` varchar(15) NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` MODIFY COLUMN \`DLR_WANO\` varchar(255) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` MODIFY COLUMN \`MNF_WANO\` varchar(255) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`EML_OTP_EXPR_AT\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`EML_OTP_CODE\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`IS_PASS_CHNGD\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`IS_EMAIL_VRFD\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`DLR_WANO_10\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`DLR_WANO_9\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`DLR_WANO_8\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`DLR_WANO_7\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`DLR_WANO_6\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`DLR_WANO_5\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`DLR_WANO_4\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`DLR_WANO_3\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`DLR_WANO_2\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`EML_OTP_EXPR_AT\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`EML_OTP_CODE\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`IS_PASS_CHNGD\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`IS_EMAIL_VRFD\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`MNF_WANO_10\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`MNF_WANO_9\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`MNF_WANO_8\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`MNF_WANO_7\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`MNF_WANO_6\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`MNF_WANO_5\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`MNF_WANO_4\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`MNF_WANO_3\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`MNF_WANO_2\``,
    );
  }
}
