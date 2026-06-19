import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateHsnCodeAndItemUnitLengthInItemMasterEntityTable1780924486959 implements MigrationInterface {
  name = 'UpdateHsnCodeAndItemUnitLengthInItemMasterEntityTable1780924486959';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`ITM_MAST\` MODIFY \`HSN_CODE\` char(10) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`ITM_MAST\` MODIFY \`ITM_UNIT\` varchar(20) NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`ITM_MAST\` MODIFY \`ITM_UNIT\` varchar(3) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`ITM_MAST\` MODIFY \`HSN_CODE\` char(8) NULL`,
    );
  }
}
