import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddComplaintEntityTableAndComplaintActionLogEntityTable1768826100845 implements MigrationInterface {
  name = 'AddComplaintEntityTableAndComplaintActionLogEntityTable1768826100845';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`COMPLAINT\` (\`ID\` varchar(36) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`CMPLN_NMBR\` varchar(20) NOT NULL, \`CMPLN_DATE\` date NOT NULL, \`CMPLN_TIME\` time NULL, \`CMPLN_TYPE\` varchar(100) NOT NULL, \`CMPLN_DESC\` text NULL, \`CP_NAME\` varchar(100) NULL, \`CON_NMBR\` varchar(20) NULL, \`REF_INVN\` varchar(50) NULL, \`INV_DATE\` date NULL, \`DLR_CODE\` varchar(10) NULL, \`CMP_BY\` varchar(100) NULL, \`CMP_STAT\` enum ('pending', 'open', 'close') NOT NULL DEFAULT 'pending', \`CRT_BY\` varchar(100) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`COMPLAINT_ACTION_LOG\` (\`ID\` varchar(36) NOT NULL, \`CMP_ID\` varchar(255) NOT NULL, \`FLW_DATE\` date NULL, \`FLW_BY\` varchar(100) NULL, \`CON_PRSN\` varchar(100) NULL, \`ACTN_DESC\` text NULL, \`IS_VISIT\` tinyint NOT NULL DEFAULT 0, \`VST_DATE\` date NULL, \`VST_DESC\` text NULL, \`IS_CLOSE\` tinyint NOT NULL DEFAULT 0, \`CLS_REMA\` text NULL, \`CLS_DATE\` datetime NULL, \`CLS_BY\` varchar(100) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` ADD CONSTRAINT \`FK_f3eca6eea12efce7b3a3675f4fe\` FOREIGN KEY (\`CMP_ID\`) REFERENCES \`COMPLAINT\`(\`ID\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` DROP FOREIGN KEY \`FK_f3eca6eea12efce7b3a3675f4fe\``,
    );
    await queryRunner.query(`DROP TABLE \`COMPLAINT_ACTION_LOG\``);
    await queryRunner.query(`DROP TABLE \`COMPLAINT\``);
  }
}
