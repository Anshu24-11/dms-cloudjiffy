import { Expose } from 'class-transformer';
import { CreateSubscriptionResponseDto } from './create-subscription-response.dto';
import { ApiProperty } from '@nestjs/swagger';
import { GetDealerResDto } from '../../dealer/dto/res';

export class GetSubscriptionDetailsResponseDto extends CreateSubscriptionResponseDto {
  @Expose()
  @ApiProperty({ type: String, example: 'KIA INTERNATIONAL' })
  manufacturerName: string;

  @Expose()
  @ApiProperty({ type: Number, example: 10 })
  activeDealerCount: number;

  @Expose()
  @ApiProperty({ type: Number, example: 10 })
  inactiveDealerCount: number;

  @Expose()
  @ApiProperty({ type: [GetDealerResDto] })
  dealers: GetDealerResDto[];
}
