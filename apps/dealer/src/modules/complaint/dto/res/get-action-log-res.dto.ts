import { Expose } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class GetActionLogsResDto {
  @Expose()
  @ApiProperty({ example: 1 })
  id: number;

  @Expose()
  @ApiProperty({ example: 1 })
  complaintId: number;

  @Expose()
  @ApiPropertyOptional({ example: '2025-01-25' })
  followUpDate?: Date;

  @Expose()
  @ApiPropertyOptional({ example: 'John Doe' })
  followUpBy?: string;

  @Expose()
  @ApiPropertyOptional({ example: 'Jane Smith' })
  contactPerson?: string;

  @Expose()
  @ApiPropertyOptional({ example: 'Follow-up call scheduled' })
  description?: string;

  @Expose()
  @ApiProperty({ example: false })
  isVisited: boolean;

  @Expose()
  @ApiPropertyOptional({ example: '2025-01-26' })
  visitedDate?: Date;

  @Expose()
  @ApiPropertyOptional({ example: 'Visited the dealer location' })
  visitDescription?: string;

  @Expose()
  @ApiProperty({ example: '2025-01-22T10:30:00.000Z' })
  createdAt: Date;

  @Expose()
  @ApiProperty({ example: '2025-01-22T10:30:00.000Z' })
  updatedAt: Date;

  @Expose()
  @ApiProperty({ example: false })
  isClosingEntry: boolean;

  @Expose()
  @ApiPropertyOptional({ example: 'Issue resolved' })
  closingRemark?: string;

  @Expose()
  @ApiPropertyOptional({ example: '2025-01-26T10:30:00.000Z' })
  closingDate?: Date;

  @Expose()
  @ApiPropertyOptional({ example: 'Admin User' })
  closingBy?: string;
}
