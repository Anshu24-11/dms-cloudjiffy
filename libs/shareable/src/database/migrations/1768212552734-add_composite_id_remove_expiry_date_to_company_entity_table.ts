import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCompositeIdRemoveExpiryDateToCompanyEntityTable1768212552734 implements MigrationInterface {
  name = 'AddCompositeIdRemoveExpiryDateToCompanyEntityTable1768212552734';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`CMP_MAST\` CHANGE \`expiry_date\` \`ID\` datetime NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE \`CMP_MAST\` DROP COLUMN \`ID\``);
    await queryRunner.query(
      `ALTER TABLE \`CMP_MAST\` ADD \`ID\` varchar(20) NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE \`CMP_MAST\` DROP PRIMARY KEY`);
    await queryRunner.query(
      `ALTER TABLE \`CMP_MAST\` ADD PRIMARY KEY (\`CMP_CODE\`, \`ID\`)`,
    );
    await queryRunner.query(`ALTER TABLE \`CMP_MAST\` DROP PRIMARY KEY`);
    await queryRunner.query(
      `ALTER TABLE \`CMP_MAST\` ADD PRIMARY KEY (\`ID\`)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE \`CMP_MAST\` DROP PRIMARY KEY`);
    await queryRunner.query(
      `ALTER TABLE \`CMP_MAST\` ADD PRIMARY KEY (\`CMP_CODE\`, \`ID\`)`,
    );
    await queryRunner.query(`ALTER TABLE \`CMP_MAST\` DROP PRIMARY KEY`);
    await queryRunner.query(
      `ALTER TABLE \`CMP_MAST\` ADD PRIMARY KEY (\`CMP_CODE\`)`,
    );
    await queryRunner.query(`ALTER TABLE \`CMP_MAST\` DROP COLUMN \`ID\``);
    await queryRunner.query(
      `ALTER TABLE \`CMP_MAST\` ADD \`ID\` datetime NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`CMP_MAST\` CHANGE \`ID\` \`expiry_date\` datetime NOT NULL`,
    );
  }
}
