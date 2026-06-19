import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateUuidToIntegerAutoIncrementForSomeEntitiesTables1771240486979 implements MigrationInterface {
  name = 'UpdateUuidToIntegerAutoIncrementForSomeEntitiesTables1771240486979';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE \`DLR_PRMISN\``);
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` DROP FOREIGN KEY \`FK_f3eca6eea12efce7b3a3675f4fe\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PARTY_MAST\` CHANGE \`BLG_PRTY_ID\` \`ID\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` DROP PRIMARY KEY`,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` DROP COLUMN \`REQ_ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` ADD \`ID\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_SCHT\` ADD \`BLG_PRTY_ID\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_SCHT\` ADD \`BAL_QNTY\` decimal(18,3) NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_SCHT\` ADD \`ADV_RCVD\` tinyint NOT NULL DEFAULT 0`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_SCHT\` ADD \`COP_PCES\` int NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DEALER_REQUEST\` ADD \`DLR_PRMISN\` json NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_ORDR\` ADD \`BLG_PRTY_ID\` int NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT\` ADD \`ACTION_LOG_IDS\` text NULL`,
    );
    await queryRunner.query(`ALTER TABLE \`SYNC_STATUS\` DROP PRIMARY KEY`);
    await queryRunner.query(`ALTER TABLE \`SYNC_STATUS\` DROP COLUMN \`ID\``);
    await queryRunner.query(
      `ALTER TABLE \`SYNC_STATUS\` ADD \`ID\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`,
    );
    await queryRunner.query(
      `ALTER TABLE \`OUTSTANDING_FORMAT\` DROP PRIMARY KEY`,
    );
    await queryRunner.query(
      `ALTER TABLE \`OUTSTANDING_FORMAT\` DROP COLUMN \`ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`OUTSTANDING_FORMAT\` ADD \`ID\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` DROP COLUMN \`BLG_PRTY_ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` ADD \`BLG_PRTY_ID\` int NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE \`BLG_PARTY_MAST\` DROP PRIMARY KEY`);
    await queryRunner.query(
      `ALTER TABLE \`BLG_PARTY_MAST\` DROP COLUMN \`ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PARTY_MAST\` ADD \`ID\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`,
    );
    await queryRunner.query(`ALTER TABLE \`DEALER_REQUEST\` DROP PRIMARY KEY`);
    await queryRunner.query(
      `ALTER TABLE \`DEALER_REQUEST\` DROP COLUMN \`ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DEALER_REQUEST\` ADD \`ID\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DEALER_REQUEST\` CHANGE \`REQ_STAT\` \`REQ_STAT\` enum ('pending', 'approved', 'rejected', 'blacklisted') NOT NULL DEFAULT 'pending'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` DROP PRIMARY KEY`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` DROP COLUMN \`ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` ADD \`ID\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` DROP COLUMN \`CMP_ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` ADD \`CMP_ID\` int NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE \`COMPLAINT\` DROP PRIMARY KEY`);
    await queryRunner.query(`ALTER TABLE \`COMPLAINT\` DROP COLUMN \`ID\``);
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT\` ADD \`ID\` int NOT NULL PRIMARY KEY AUTO_INCREMENT`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` ADD CONSTRAINT \`FK_fd3d18a86e61f45e58e362f6373\` FOREIGN KEY (\`ID\`) REFERENCES \`COMPLAINT\`(\`ID\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`DLR_PRMISN\` (\`ID\` varchar(36) NOT NULL, \`DLR_CODE\` varchar(20) NOT NULL, \`MNF_CODE\` varchar(10) NOT NULL, \`PRMISN\` json NOT NULL, \`IS_ACTIVE\` tinyint NOT NULL DEFAULT 1, \`GRANTED_BY\` varchar(100) NULL, \`GRANTED_DATE\` datetime NULL, \`CREATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`UPDATED_AT\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (\`ID\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` DROP FOREIGN KEY \`FK_fd3d18a86e61f45e58e362f6373\``,
    );
    await queryRunner.query(`ALTER TABLE \`COMPLAINT\` DROP COLUMN \`ID\``);
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT\` ADD \`ID\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT\` ADD PRIMARY KEY (\`ID\`)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` DROP COLUMN \`CMP_ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` ADD \`CMP_ID\` varchar(255) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` DROP COLUMN \`ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` ADD \`ID\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` ADD PRIMARY KEY (\`ID\`)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DEALER_REQUEST\` CHANGE \`REQ_STAT\` \`REQ_STAT\` enum ('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending'`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DEALER_REQUEST\` DROP COLUMN \`ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DEALER_REQUEST\` ADD \`ID\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`DEALER_REQUEST\` ADD PRIMARY KEY (\`ID\`)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PARTY_MAST\` DROP COLUMN \`ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PARTY_MAST\` ADD \`ID\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PARTY_MAST\` ADD PRIMARY KEY (\`ID\`)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` DROP COLUMN \`BLG_PRTY_ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` ADD \`BLG_PRTY_ID\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`OUTSTANDING_FORMAT\` DROP COLUMN \`ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`OUTSTANDING_FORMAT\` ADD \`ID\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`OUTSTANDING_FORMAT\` ADD PRIMARY KEY (\`ID\`)`,
    );
    await queryRunner.query(`ALTER TABLE \`SYNC_STATUS\` DROP COLUMN \`ID\``);
    await queryRunner.query(
      `ALTER TABLE \`SYNC_STATUS\` ADD \`ID\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`SYNC_STATUS\` ADD PRIMARY KEY (\`ID\`)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT\` DROP COLUMN \`ACTION_LOG_IDS\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_ORDR\` DROP COLUMN \`BLG_PRTY_ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DEALER_REQUEST\` DROP COLUMN \`DLR_PRMISN\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_SCHT\` DROP COLUMN \`COP_PCES\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_SCHT\` DROP COLUMN \`ADV_RCVD\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_SCHT\` DROP COLUMN \`BAL_QNTY\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`DLR_SCHT\` DROP COLUMN \`BLG_PRTY_ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` DROP COLUMN \`ID\``,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` ADD \`REQ_ID\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PRTY_REQ_APRVL\` ADD PRIMARY KEY (\`REQ_ID\`)`,
    );
    await queryRunner.query(
      `ALTER TABLE \`BLG_PARTY_MAST\` CHANGE \`ID\` \`BLG_PRTY_ID\` varchar(36) NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE \`COMPLAINT_ACTION_LOG\` ADD CONSTRAINT \`FK_f3eca6eea12efce7b3a3675f4fe\` FOREIGN KEY (\`CMP_ID\`) REFERENCES \`COMPLAINT\`(\`ID\`) ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
