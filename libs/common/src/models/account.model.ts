import {
  Index,
  Column,
  Entity,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { AccountStatus } from '../constants/enums';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity()
@Index('IDX_USER_EMAIL', ['email'])
export class Account {
  @PrimaryGeneratedColumn({
    type: 'bigint',
  })
  id: number;

  @Column({
    nullable: true,
    default: '',
  })
  @ApiPropertyOptional({
    example: 'Kunle',
    description: 'First name',
  })
  firstName: string;

  @Column({
    nullable: true,
    default: '',
  })
  @ApiPropertyOptional({
    example: 'Adeboye',
    description: 'Last name',
  })
  lastName: string;

  @Column({
    nullable: false,
    default: '',
  })
  @ApiPropertyOptional({
    example: '',
    description: 'Email',
  })
  email: string;

  @Column({
    nullable: false,
    default: '',
  })
  @ApiPropertyOptional({
    description: 'New email address e.g tundeomotayo11@gmail.com.',
  })
  newEmail: string;

  @Column({
    nullable: false,
    default: '',
  })
  @ApiPropertyOptional({
    example: '',
    description: 'Password',
  })
  password: string;

  @Column({
    nullable: true,
    default: 'https://livestocx-media.s3.amazonaws.com/avatars/avatar.png',
  })
  @ApiPropertyOptional({
    example: 'https://livestocx-media.s3.amazonaws.com/avatars/avatar.png',
    description: 'Avatar URL',
  })
  avatar: string;

  @Column({
    nullable: true,
    default: '',
  })
  @ApiPropertyOptional({
    example: '',
    description: 'FCM token',
  })
  fcmToken: string;
  
  @Column({
    nullable: true,
    default: '',
  })
  @ApiPropertyOptional({
    description: 'Activation code by e.g 5492',
  })
  activationCode: string;

  @Column({
    default: null,
    nullable: true,
    type: 'timestamp',
  })
  @ApiPropertyOptional({
    description: 'Activation code expires by e.g 2024-11-10_T_11:29:22',
  })
  activationCodeExpires: Date;

  @Column({
    type: 'enum',
    enum: AccountStatus,
    default: AccountStatus.ACTIVE,
  })
  @ApiPropertyOptional({
    description: 'Account status e.g ACTIVE',
  })
  status: AccountStatus;

  @Column({
    nullable: true,
    default: '',
  })
  @ApiPropertyOptional({
    description: 'Password reset code by e.g 5492',
  })
  passwordResetCode: string;

  @Column({
    nullable: true,
    default: '',
  })
  @ApiPropertyOptional({
    description: 'Password reset token by e.g ja92jkAjj11ma2',
  })
  passwordResetToken: string;

  @Column({
    default: null,
    nullable: true,
    type: 'timestamp',
  })
  @ApiPropertyOptional({
    description: 'Password reset code expires by e.g 2024-11-10_T_11:29:22',
  })
  passwordResetCodeExpires: Date;

  @CreateDateColumn({ nullable: true })
  createdAt: Date;

  @UpdateDateColumn({ nullable: true })
  updatedAt: Date;
}


export class AccountInfo {
  @ApiProperty({ example: '75' })
  id: string;

  @ApiProperty({ example: 'Ibrahim' })
  firstName: string;

  @ApiProperty({ example: 'Gyang' })
  lastName: string;

  @ApiProperty({ example: 'gibrahim@yopmail.com' })
  email: string;

  @ApiProperty({
    example: 'https://livestocx-media.s3.amazonaws.com/avatars/avatar.png',
  })
  avatar: string;

  @ApiProperty({ example: 'active', enum: AccountStatus })
  status: AccountStatus;
}
