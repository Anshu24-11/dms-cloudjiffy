import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBillingPartyEntityTableAndBillPartyRequestApprovalEntityTable1768214213694 implements MigrationInterface {
  name =
    'AddBillingPartyEntityTableAndBillPartyRequestApprovalEntityTable1768214213694';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`BLG_PARTY_MAST\` (\`BLG_PRTY_ID\` varchar(36) NOT NULL, \`DLR_CODE\` varchar(50) NOT NULL, \`PRTY_NAME\` varchar(150) NOT NULL, \`GST_NMBR\` varchar(15) NULL, \`PRTY_ADDR\` varchar(250) NULL, \`PRTY_PHON\` varchar(15) NULL, \`PRTY_EMID\` varchar(50) NULL, \`IS_ACTIVE\` tinyint NOT NULL DEFAULT 1, \`CREATED_BY\` varchar(255) NULL, \`UPDATED_BY\` varchar(255) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`BLG_PRTY_ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`BLG_PRTY_REQ_APRVL\` (\`REQ_ID\` varchar(36) NOT NULL, \`BLG_PRTY_ID\` varchar(36) NOT NULL, \`DLR_CODE\` varchar(50) NOT NULL, \`MNF_CODE\` varchar(50) NOT NULL, \`APRVL_STAT\` enum ('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING', \`REQ_REMARK\` varchar(500) NULL, \`RJCT_REASON\` varchar(500) NULL, \`APPROVED_BY\` varchar(255) NULL, \`APPROVED_AT\` datetime NULL, \`REJECTED_BY\` varchar(255) NULL, \`REJECTED_AT\` datetime NULL, \`CREATED_BY\` varchar(255) NULL, \`UPDATED_BY\` varchar(255) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`REQ_ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`BLG_PRTY_IDS\` text NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`BLG_PRTY_IDS\` text NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`BLG_PRTY_IDS\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`BLG_PRTY_IDS\``,
    );
    await queryRunner.query(`DROP TABLE \`BLG_PRTY_REQ_APRVL\``);
    await queryRunner.query(`DROP TABLE \`BLG_PARTY_MAST\``);
  }
}
