import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddPartyPartyGroupAndPartyMappingEntitiesTables1768295145479 implements MigrationInterface {
  name = 'AddPartyPartyGroupAndPartyMappingEntitiesTables1768295145479';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`REF_ADDR\` (\`ID\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`ADR_CODE\` varchar(6) NOT NULL, \`ADR_NAME\` varchar(60) NOT NULL, \`ADR_DETA\` varchar(300) NOT NULL, \`PHO_NMBR\` varchar(50) NOT NULL, \`GST_NMBR\` varchar(15) NOT NULL, \`PIN_CODE\` varchar(6) NOT NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`REF_GRUP\` (\`ID\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`GRP_CODE\` char(4) NOT NULL, \`GRP_NAME\` varchar(50) NOT NULL, \`PHO_NMBR\` varchar(100) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`MAP_LDAD\` (\`ID\` varchar(40) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`LED_CODE\` char(6) NOT NULL, \`ADR_CODE\` varchar(6) NOT NULL, \`GRP_CODE\` char(6) NOT NULL, \`DLR_CODE\` varchar(6) NOT NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`MAP_LDAD\``);
    await queryRunner.query(`DROP TABLE \`REF_GRUP\``);
    await queryRunner.query(`DROP TABLE \`REF_ADDR\``);
  }
}
