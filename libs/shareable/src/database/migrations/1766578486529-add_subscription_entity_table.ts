import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSubscriptionEntityTable1766578486529 implements MigrationInterface {
  name = 'AddSubscriptionEntityTable1766578486529';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`SUBS_MAST\` (\`SUBS_CODE\` varchar(50) NOT NULL, \`MNF_CODE\` varchar(255) NOT NULL, \`ALLOW_DLRSNO\` bigint NOT NULL DEFAULT '0', \`SUBS_TYPE\` enum ('yearly', 'half_yearly', 'quarterly', 'monthly') NOT NULL, \`START_DATE\` timestamp NOT NULL, \`END_DATE\` timestamp NOT NULL, \`INVC_NMBR\` varchar(255) NOT NULL, \`INVC_DATE\` timestamp NOT NULL, \`SUBS_PRMISN\` json NOT NULL, \`IS_ACTIVE\` tinyint NOT NULL DEFAULT 1, \`DLR_CODES\` text NOT NULL, \`CREATED_BY\` varchar(255) NULL, \`UPDATED_BY\` varchar(255) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`SUBS_CODE\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`SUBS_MAST\``);
  }
}
