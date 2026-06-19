import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateSubscriptionTypeHalfYearlyToHalfYearlyWithSpaceInSubscriptionEntityTable1772538366694 implements MigrationInterface {
  name =
    'UpdateSubscriptionTypeHalfYearlyToHalfYearlyWithSpaceInSubscriptionEntityTable1772538366694';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`SUBS_MAST\` CHANGE \`SUBS_TYPE\` \`SUBS_TYPE\` enum ('yearly', 'half_yearly', 'half yearly', 'quarterly', 'monthly') NOT NULL`,
    );

    await queryRunner.query(
      `UPDATE \`SUBS_MAST\` SET \`SUBS_TYPE\` = 'half yearly' WHERE \`SUBS_TYPE\` = 'half_yearly'`,
    );

    await queryRunner.query(
      `ALTER TABLE \`SUBS_MAST\` CHANGE \`SUBS_TYPE\` \`SUBS_TYPE\` enum ('yearly', 'half yearly', 'quarterly', 'monthly') NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`SUBS_MAST\` CHANGE \`SUBS_TYPE\` \`SUBS_TYPE\` enum ('yearly', 'half_yearly', 'half yearly', 'quarterly', 'monthly') NOT NULL`,
    );

    await queryRunner.query(
      `UPDATE \`SUBS_MAST\` SET \`SUBS_TYPE\` = 'half_yearly' WHERE \`SUBS_TYPE\` = 'half yearly'`,
    );

    await queryRunner.query(
      `ALTER TABLE \`SUBS_MAST\` CHANGE \`SUBS_TYPE\` \`SUBS_TYPE\` enum ('yearly', 'half_yearly', 'quarterly', 'monthly') NOT NULL`,
    );
  }
}
