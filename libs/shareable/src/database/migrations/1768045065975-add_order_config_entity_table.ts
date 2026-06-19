import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOrderConfigEntityTable1768045065975 implements MigrationInterface {
  name = 'AddOrderConfigEntityTable1768045065975';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`ORDR_CONFIG\` (\`MNF_CODE\` varchar(50) NOT NULL, \`COMPANY\` json NOT NULL, \`ORDER_REF_NO\` json NOT NULL, \`PARTY_GROUP\` json NOT NULL, \`PARTY\` json NOT NULL, \`ADDRESS\` json NOT NULL, \`ITEM_NAME\` json NOT NULL, \`LOT_NO\` json NOT NULL, \`GRADE\` json NOT NULL, \`SUB_GRADE\` json NOT NULL, \`PIECES_BOX\` json NOT NULL, \`QUANTITY\` json NOT NULL, \`COPS_CHEESE\` json NOT NULL, \`RATE\` json NOT NULL, \`REMARK\` json NOT NULL, \`DESIGN\` json NOT NULL, \`COLOUR\` json NOT NULL, \`SHADE\` json NOT NULL, \`ENDS\` json NOT NULL, \`WIDTH\` json NOT NULL, \`LENGTH\` json NOT NULL, \`CREATED_BY\` varchar(255) NULL, \`UPDATED_BY\` varchar(255) NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`MNF_CODE\`)) ENGINE=InnoDB`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`ORDR_CONFIG\``);
  }
}
