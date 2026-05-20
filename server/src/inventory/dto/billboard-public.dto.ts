import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class BillboardPublicDto {
  @ApiProperty({
    description: 'Unique workspace identifier for the advertising slot',
    example: 'AD-NY-001',
  })
  @Expose()
  spaceId: string;

  @ApiProperty({
    description: 'The promotional name of the physical listing location',
    example: 'Times Square Spectacular LED',
  })
  @Expose()
  locationName: string;

  @ApiProperty({
    description: 'The street address of the location',
    example: 'Broadway & W 46th St, New York, NY 10036',
  })
  @Expose()
  address: string;

  @ApiProperty({
    description: 'The measurements of the physical board',
    example: "14' x 48'",
  })
  @Expose()
  dimensions: string;

  @ApiProperty({
    description: 'The layout format style of the board space',
    example: 'Digital LED',
  })
  @Expose()
  formatType: string;

  @ApiProperty({
    description: 'The monthly lease rate of the board space in USD',
    example: 15000,
  })
  @Expose()
  monthlyPrice: number;

  @ApiProperty({
    description: 'Whether the billboard is currently available or rented',
    enum: ['Available', 'Rented'],
    example: 'Rented',
  })
  @Expose()
  status: 'Available' | 'Rented';

  @ApiProperty({
    description: 'The date the space will become available next',
    example: '2026-09-01',
  })
  @Expose()
  nextAvailableDate: string;

  @ApiProperty({
    description: 'Active discounts or bonuses running on this slot',
    example: '10% off for 6+ month contracts',
    required: false,
  })
  @Expose()
  promotions?: string;
}
