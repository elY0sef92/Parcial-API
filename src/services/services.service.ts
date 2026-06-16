import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  async create(createServiceDto: CreateServiceDto, providerId: number) {
    const service = this.servicesRepository.create({
      ...createServiceDto,
      providerId,
    });
    return this.servicesRepository.save(service);
  }

  async findAll() {
    return this.servicesRepository.find({
      relations: { provider: true },
    });
  }
}
