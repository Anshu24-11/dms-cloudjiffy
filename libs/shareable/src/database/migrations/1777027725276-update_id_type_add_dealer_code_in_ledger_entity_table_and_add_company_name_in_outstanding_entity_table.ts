import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateIdTypeAddDealerCodeInLedgerEntityTableAndAddCompanyNameInOutstandingEntityTable1777027725276 implements MigrationInterface {
  name =
    'UpdateIdTypeAddDealerCodeInLedgerEntityTableAndAddCompanyNameInOutstandingEntityTable1777027725276';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`RPT_OS\` ADD \`CMP_NAME\` varchar(150) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`ACC_CRDR\` ADD \`DLR_CODE\` varchar(10) NULL`,
    );
    await queryRunner.query(`ALTER TABLE \`ACC_CRDR\` DROP PRIMARY KEY`);
    await queryRunner.query(`ALTER TABLE \`ACC_CRDR\` DROP COLUMN \`ID\``);
    await queryRunner.query(
      `ALTER TABLE \`ACC_CRDR\` ADD \`ID\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE \`ACC_CRDR\` DROP COLUMN \`ID\``);
    await queryRunner.query(
      `ALTER TABLE \`ACC_CRDR\` ADD \`ID\` varchar(50) NULL`,
    );
    await queryRunner.query(
      `UPDATE \`ACC_CRDR\`
       SET \`ID\` = CONCAT(
         COALESCE(\`MNF_CODE\`, ''),
         '_',
         COALESCE(\`CMP_CODE\`, ''),
         '_',
         COALESCE(\`BRN_CODE\`, ''),
         '_',
         COALESCE(\`TRN_CODE\`, ''),
         '_',
         COALESCE(\`TRN_SRNO\`, '')
       )`,
    );
    await queryRunner.query(
      `ALTER TABLE \`ACC_CRDR\` MODIFY \`ID\` varchar(50) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`ACC_CRDR\` ADD PRIMARY KEY (\`ID\`)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`ACC_CRDR\` DROP COLUMN \`DLR_CODE\``,
    );
    await queryRunner.query(`ALTER TABLE \`RPT_OS\` DROP COLUMN \`CMP_NAME\``);
  }
}
