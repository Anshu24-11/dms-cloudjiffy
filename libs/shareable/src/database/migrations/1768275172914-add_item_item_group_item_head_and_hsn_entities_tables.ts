import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddItemItemGroupItemHeadAndHsnEntitiesTables1768275172914 implements MigrationInterface {
  name = 'AddItemItemGroupItemHeadAndHsnEntitiesTables1768275172914';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`ITM_MHED\` (\`ID\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`IHD_CODE\` char(5) NOT NULL, \`IHD_NAME\` varchar(50) NOT NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`ITM_GRUP\` (\`ID\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`IGP_CODE\` char(5) NOT NULL, \`IGP_NAME\` varchar(50) NOT NULL, \`IHD_CODE\` char(5) NOT NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`HSN_MAST\` (\`ID\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`HSN_CODE\` char(8) NOT NULL, \`HSN_DESC\` varchar(50) NOT NULL, \`GST_RATE\` decimal(18,2) NOT NULL, \`HSN_TYPE\` char(1) NOT NULL, \`GST_RAT1\` decimal(18,2) NOT NULL, \`GST_CESS\` decimal(18,2) NOT NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`ITM_MAST\` (\`ID\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`ITM_CODE\` char(5) NOT NULL, \`ITM_NAME\` varchar(255) NOT NULL, \`IGP_CODE\` char(5) NOT NULL, \`IHD_CODE\` char(5) NOT NULL, \`HSN_CODE\` char(8) NULL, \`ITM_UNIT\` varchar(3) NULL, \`IS_ACTIVE\` tinyint NOT NULL DEFAULT 1, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`ITM_MAST\``);
    await queryRunner.query(`DROP TABLE \`HSN_MAST\``);
    await queryRunner.query(`DROP TABLE \`ITM_GRUP\``);
    await queryRunner.query(`DROP TABLE \`ITM_MHED\``);
  }
}
