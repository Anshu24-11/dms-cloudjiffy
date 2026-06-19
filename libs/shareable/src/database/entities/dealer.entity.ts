import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'DLR_MAST' })
export class DealerEntity {
  @PrimaryColumn({ name: 'DLR_CODE', type: 'varchar', length: 50 })
  dealerCode: string;

  @Column({ name: 'DLR_NAME', type: 'varchar', nullable: true })
  dealerName: string;

  @Column({
    name: 'GST_NMBR',
    type: 'varchar',
    length: 20,
    nullable: true,
    default: null,
  })
  gstNumber: string | null;

  @Column({ name: 'DLR_ADDR', type: 'varchar', nullable: true })
  address: string;

  @Column({ name: 'DLR_PHON', type: 'varchar', nullable: true })
  mobileNumber: string;

  @Column({ name: 'CP_NAME', type: 'varchar', nullable: true })
  contactPerson: string;

  @Column({ name: 'DLR_WANO', type: 'varchar', length: 15, nullable: true })
  whatsappNumber: string;

  @Column({ name: 'DLR_WANO_2', type: 'varchar', length: 15, nullable: true })
  whatsappNumber2: string | null;

  @Column({ name: 'DLR_WANO_3', type: 'varchar', length: 15, nullable: true })
  whatsappNumber3: string | null;

  @Column({ name: 'DLR_WANO_4', type: 'varchar', length: 15, nullable: true })
  whatsappNumber4: string | null;

  @Column({ name: 'DLR_WANO_5', type: 'varchar', length: 15, nullable: true })
  whatsappNumber5: string | null;

  @Column({ name: 'DLR_WANO_6', type: 'varchar', length: 15, nullable: true })
  whatsappNumber6: string | null;

  @Column({ name: 'DLR_WANO_7', type: 'varchar', length: 15, nullable: true })
  whatsappNumber7: string | null;

  @Column({ name: 'DLR_WANO_8', type: 'varchar', length: 15, nullable: true })
  whatsappNumber8: string | null;

  @Column({ name: 'DLR_WANO_9', type: 'varchar', length: 15, nullable: true })
  whatsappNumber9: string | null;

  @Column({ name: 'DLR_WANO_10', type: 'varchar', length: 15, nullable: true })
  whatsappNumber10: string | null;

  @Column({ name: 'DLR_EMID', type: 'varchar', unique: true })
  email: string;

  @Column({ name: 'DLR_PASS', type: 'varchar' })
  password: string;

  @Column({ name: 'OTP_CODE', type: 'char', length: 6, nullable: true })
  otpCode: string | null;

  @Column({ name: 'OTP_EXPR_AT', type: 'datetime', nullable: true })
  otpExpiryAt: Date | null;

  @Column({ name: 'IS_EMAIL_VRFD', type: 'boolean', default: false })
  isEmailVerified: boolean;

  @Column({ name: 'IS_PASS_CHNGD', type: 'boolean', default: false })
  isPasswordChanged: boolean;

  @Column({ name: 'EML_OTP_CODE', type: 'char', length: 6, nullable: true })
  emailOtpCode: string | null;

  @Column({ name: 'EML_OTP_EXPR_AT', type: 'datetime', nullable: true })
  emailOtpExpiryAt: Date | null;

  @Column({ name: 'IS_ACTIVE', type: 'boolean', default: false })
  isActive: boolean;

  @Column({ name: 'MNF_CODES', type: 'simple-array', nullable: true })
  manufacturerCodes: string[];

  @Column({ name: 'BLG_PRTY_IDS', type: 'simple-array', nullable: true })
  billingPartyIds: number[];

  @Column({ name: 'CREATED_BY', type: 'varchar', nullable: true })
  createdBy?: string;

  @Column({ name: 'UPDATED_BY', type: 'varchar', nullable: true })
  updatedBy?: string;

  @CreateDateColumn({ name: 'CREATED_AT' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'UPDATED_AT' })
  updatedAt: Date;
}
