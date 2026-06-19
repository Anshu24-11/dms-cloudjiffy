import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateLedMasterColumnsLengthInLedMasterEntityTable1781164406587 implements MigrationInterface {
  name = 'UpdateLedMasterColumnsLengthInLedMasterEntityTable1781164406587';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`LED_NAME\` varchar(100) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`LHD_CODE\` char(3) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`OFF_ADDR\` varchar(200) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`LED_PANN\` varchar(50) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`GRP_CODE\` char(4) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`CRE_DAYS\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`CRE_LIMI\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`EMA_ADDR\` varchar(200) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`FLD_NAME\` varchar(15) NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`FLD_NAME\` varchar(25) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`EMA_ADDR\` varchar(50) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`CRE_LIMI\` decimal(18,2) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`CRE_DAYS\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`GRP_CODE\` varchar(4) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`LED_PANN\` varchar(10) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`OFF_ADDR\` varchar(250) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`LHD_CODE\` char(2) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`LED_MAST\` MODIFY \`LED_NAME\` varchar(50) NOT NULL`,
    );
  }
}
