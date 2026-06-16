import { Controller, Get } from '@nestjs/common';
import { ServicesService } from './services.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('public')
@Controller('public')
export class PublicController {
  constructor(private servicesService: ServicesService) {}

  @Get('services')
  @ApiOperation({
    summary: 'Obtener todos los servicios disponibles (sin autenticación)',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de servicios con información del proveedor',
  })
  async getServices() {
    const services = await this.servicesService.findAll();
    return services.map((service) => ({
      id: service.id,
      title: service.title,
      category: service.category,
      price: service.price,
      freelancer: service.provider.name,
    }));
  }
}
