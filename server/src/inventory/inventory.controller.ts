import { Controller, Get, UseInterceptors, ClassSerializerInterceptor, SerializeOptions } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { InventoryService } from './inventory.service';
import { BillboardPublicDto } from './dto/billboard-public.dto';

@ApiTags('inventory')
@Controller('api/inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  @ApiOperation({
    summary: 'Retrieve all physical billboard spaces catalog',
    description: 'Retrieves the complete list of physical advertising slots loaded from the Excel database. Sensitive information is filtered out.',
  })
  @ApiResponse({
    status: 200,
    description: 'Catalog list retrieved successfully.',
    type: [BillboardPublicDto],
  })
  @UseInterceptors(ClassSerializerInterceptor)
  @SerializeOptions({
    type: BillboardPublicDto,
    excludeExtraneousValues: true,
  })
  getInventory(): BillboardPublicDto[] {
    // Returns inventory list, ClassSerializerInterceptor automatically maps and prunes sensitive parameters
    return this.inventoryService.getPublicInventory();
  }
}
