import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDealerEntityTable1766580083730 implements MigrationInterface {
  name = 'AddDealerEntityTable1766580083730';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`DLR_MAST\` (\`DLR_CODE\` varchar(50) NOT NULL, \`DLR_NAME\` varchar(255) NULL, \`GST_NMBR\` varchar(255) NOT NULL, \`DLR_ADDR\` varchar(255) NULL, \`DLR_PHON\` varchar(255) NULL, \`CP_NAME\` varchar(255) NULL, \`DLR_WANO\` varchar(255) NULL, \`DLR_EMID\` varchar(255) NOT NULL, \`DLR_PASS\` varchar(255) NOT NULL, \`DLR_STATUS\` enum ('pending', 'approved', 'rejected') NOT NULL, \`IS_ACTIVE\` tinyint NOT NULL DEFAULT 0, \`MNF_CODES\` text NULL, \`CREATED_BY\` varchar(255) NULL, \`UPDATED_BY\` varchar(255) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_db913ab7241ddfebd772edc806\` (\`GST_NMBR\`), UNIQUE INDEX \`IDX_fdca65e75027d12808706f0e4d\` (\`DLR_EMID\`), PRIMARY KEY (\`DLR_CODE\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX \`IDX_fdca65e75027d12808706f0e4d\` ON \`DLR_MAST\``,
    );
    await queryRunner.query(
      `DROP INDEX \`IDX_db913ab7241ddfebd772edc806\` ON \`DLR_MAST\``,
    );
    await queryRunner.query(`DROP TABLE \`DLR_MAST\``);
  }
}
