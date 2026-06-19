import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddNewSubscriptionDealerEntityTable1771564608834 implements MigrationInterface {
  name = 'AddNewSubscriptionDealerEntityTable1771564608834';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`SUBS_DLR\` (\`ID\` int NOT NULL AUTO_INCREMENT, \`SUBS_CODE\` varchar(8) NOT NULL, \`MNF_CODE\` varchar(8) NOT NULL, \`DLR_CODE\` varchar(8) NOT NULL, \`IS_ACTIVE_IN_SUBS\` tinyint NOT NULL DEFAULT 0, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`SUBS_DLR\``);
  }
}
