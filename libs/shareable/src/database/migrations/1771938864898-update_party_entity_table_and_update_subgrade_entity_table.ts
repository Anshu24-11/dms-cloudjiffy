import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdatePartyEntityTableAndUpdateSubgradeEntityTable1771938864898 implements MigrationInterface {
  name = 'UpdatePartyEntityTableAndUpdateSubgradeEntityTable1771938864898';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`SUB_GRAD\` DROP COLUMN \`GRD_NAME\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`SUB_GRAD\` ADD \`GRD_NAME\` varchar(10) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`REF_ADDR\` CHANGE \`ADR_DETA\` \`ADR_DETA\` varchar(300) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`REF_ADDR\` CHANGE \`PHO_NMBR\` \`PHO_NMBR\` varchar(50) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`REF_ADDR\` CHANGE \`GST_NMBR\` \`GST_NMBR\` varchar(15) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`REF_ADDR\` CHANGE \`PIN_CODE\` \`PIN_CODE\` varchar(6) NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`REF_ADDR\` CHANGE \`PIN_CODE\` \`PIN_CODE\` varchar(6) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`REF_ADDR\` CHANGE \`GST_NMBR\` \`GST_NMBR\` varchar(15) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`REF_ADDR\` CHANGE \`PHO_NMBR\` \`PHO_NMBR\` varchar(50) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`REF_ADDR\` CHANGE \`ADR_DETA\` \`ADR_DETA\` varchar(300) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`SUB_GRAD\` DROP COLUMN \`GRD_NAME\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`SUB_GRAD\` ADD \`GRD_NAME\` varchar(6) NOT NULL`,
    );
  }
}
