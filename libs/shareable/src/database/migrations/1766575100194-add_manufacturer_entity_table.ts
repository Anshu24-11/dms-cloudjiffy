import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddManufacturerEntityTable1766575100194 implements MigrationInterface {
  name = 'AddManufacturerEntityTable1766575100194';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`MNUFCTR_MAST\` (\`MNF_CODE\` varchar(50) NOT NULL, \`MNF_NAME\` varchar(255) NULL, \`GST_NMBR\` varchar(255) NOT NULL, \`MNF_ADDR\` varchar(255) NULL, \`MNF_PHON\` varchar(255) NULL, \`CP_NAME\` varchar(255) NULL, \`MNF_WANO\` varchar(255) NULL, \`MNF_EMID\` varchar(255) NOT NULL, \`MNF_PASS\` varchar(255) NOT NULL, \`IS_ACTIVE\` tinyint NOT NULL DEFAULT 1, \`SUBS_CODES\` text NULL, \`DLR_CODES\` text NULL, \`CREATED_BY\` varchar(255) NULL, \`UPDATED_BY\` varchar(255) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_0fb0673d73f4e2f03ffc5e04af\` (\`GST_NMBR\`), UNIQUE INDEX \`IDX_bfd2c1adc8c6b5588da3c1d3e2\` (\`MNF_EMID\`), PRIMARY KEY (\`MNF_CODE\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX \`IDX_bfd2c1adc8c6b5588da3c1d3e2\` ON \`MNUFCTR_MAST\``,
    );
    await queryRunner.query(
      `DROP INDEX \`IDX_0fb0673d73f4e2f03ffc5e04af\` ON \`MNUFCTR_MAST\``,
    );
    await queryRunner.query(`DROP TABLE \`MNUFCTR_MAST\``);
  }
}
