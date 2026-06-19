import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateHsnMasterEntityTable1781239050173 implements MigrationInterface {
  name = 'UpdateHsnMasterEntityTable1781239050173';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`ID\` varchar(21) NOT NULL
      `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`HSN_CODE\` char(10) NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`HSN_DESC\` varchar(200) NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`GST_RATE\` decimal(18,2) NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`HSN_TYPE\` char(1) NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`GST_RAT1\` decimal(18,2) NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`GST_CESS\` decimal(18,2) NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`GST_CESS\` decimal(18,2) NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`GST_RAT1\` decimal(18,2) NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`HSN_TYPE\` char(1) NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`GST_RATE\` decimal(18,2) NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`HSN_DESC\` varchar(50) NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`HSN_CODE\` char(8) NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`HSN_MAST\`
      MODIFY COLUMN \`ID\` varchar(20) NOT NULL
      `);
  }
}
