import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCompanyMasterEntityTable1767962496728 implements MigrationInterface {
  name = 'AddCompanyMasterEntityTable1767962496728';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`CMP_MAST\` (\`MNF_CODE\` varchar(10) NOT NULL, \`CMP_CODE\` varchar(6) NOT NULL, \`CMP_NAME\` varchar(150) NOT NULL, \`OFF_ADDR\` varchar(250) NULL, \`FAC_ADDR\` varchar(250) NULL, \`CMP_VERS\` varchar(6) NULL, \`BUS_CODE\` varchar(2) NULL, \`OFF_PHON\` varchar(50) NULL, \`GST_NMBR\` varchar(15) NULL, \`CMP_EMID\` varchar(50) NULL, \`expiry_date\` datetime NOT NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`CMP_CODE\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`CMP_MAST\``);
  }
}
