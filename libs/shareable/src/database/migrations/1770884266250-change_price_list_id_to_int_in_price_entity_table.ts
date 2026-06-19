import { MigrationInterface, QueryRunner } from 'typeorm';

export class ChangePriceListIdToIntInPriceEntityTable1770884266250 implements MigrationInterface {
  name = 'ChangePriceListIdToIntInPriceEntityTable1770884266250';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE \`PRC_LIST\` DROP PRIMARY KEY`);
    await queryRunner.query(`ALTER TABLE \`PRC_LIST\` DROP COLUMN \`ID\``);
    await queryRunner.query(
      `ALTER TABLE \`PRC_LIST\` ADD \`ID\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE \`PRC_LIST\` DROP COLUMN \`ID\``);
    await queryRunner.query(
      `ALTER TABLE \`PRC_LIST\` ADD \`ID\` varchar(40) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`PRC_LIST\` ADD PRIMARY KEY (\`ID\`)`,
    );
  }
}
