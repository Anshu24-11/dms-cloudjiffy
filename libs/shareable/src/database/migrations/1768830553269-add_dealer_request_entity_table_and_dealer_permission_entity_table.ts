import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDealerRequestEntityTableAndDealerPermissionEntityTable1768830553269 implements MigrationInterface {
  name =
    'AddDealerRequestEntityTableAndDealerPermissionEntityTable1768830553269';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`DEALER_REQUEST\` (\`ID\` varchar(36) NOT NULL, \`DLR_CODE\` varchar(50) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`REQ_STAT\` enum ('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending', \`REQ_DATE\` datetime NOT NULL, \`RES_DATE\` datetime NULL, \`RES_BY\` varchar(100) NULL, \`REJ_REAS\` text NULL, \`REQ_REMA\` text NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`DLR_PRMISN\` (\`ID\` varchar(36) NOT NULL, \`DLR_CODE\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`PRMISN\` json NOT NULL, \`IS_ACTIVE\` tinyint NOT NULL DEFAULT 1, \`GRANTED_BY\` varchar(100) NULL, \`GRANTED_DATE\` datetime NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`DLR_PRMISN\``);
    await queryRunner.query(`DROP TABLE \`DEALER_REQUEST\``);
  }
}
