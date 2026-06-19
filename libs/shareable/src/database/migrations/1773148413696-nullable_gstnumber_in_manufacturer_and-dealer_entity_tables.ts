import { MigrationInterface, QueryRunner } from 'typeorm';

export class NullableGstnumberInManufacturerAndDealerEntityTables1773148413696 implements MigrationInterface {
  name = 'NullableGstnumberInManufacturerAndDealerEntityTables1773148413696';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX \`IDX_0fb0673d73f4e2f03ffc5e04af\` ON \`MNUFCTR_MAST\``,
    );
    await queryRunner.query(
      `DROP INDEX \`IDX_db913ab7241ddfebd772edc806\` ON \`DLR_MAST\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` MODIFY \`GST_NMBR\` varchar(20) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` MODIFY \`GST_NMBR\` varchar(20) NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` DROP COLUMN \`GST_NMBR\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_MAST\` ADD \`GST_NMBR\` varchar(255) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` DROP COLUMN \`GST_NMBR\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`MNUFCTR_MAST\` ADD \`GST_NMBR\` varchar(255) NOT NULL`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX \`IDX_db913ab7241ddfebd772edc806\` ON \`DLR_MAST\` (\`GST_NMBR\`)`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX \`IDX_0fb0673d73f4e2f03ffc5e04af\` ON \`MNUFCTR_MAST\` (\`GST_NMBR\`)`,
    );
  }
}
