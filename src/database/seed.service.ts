import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { Service } from '../services/service.entity';

@Injectable()
export class SeedService implements OnModuleInit {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  async onModuleInit() {
    await this.seedData();
  }

  async seedData() {
    const userCount = await this.usersRepository.count();

    if (userCount > 0) {
      console.log('La base de datos ya tiene datos, omitiendo seed.');
      return;
    }

    // --- Crear usuarios ---
    const usersData = [
      { name: 'Juan Developer', email: 'juan@example.com', password: '1234' },
      { name: 'María Designer', email: 'maria@example.com', password: '1234' },
      { name: 'Carlos Marketing', email: 'carlos@example.com', password: '1234' },
    ];

    const users: User[] = [];
    for (const userData of usersData) {
      const user = this.usersRepository.create(userData);
      const saved = await this.usersRepository.save(user);
      users.push(saved);
      console.log(`✅ Usuario creado: ${userData.email}`);
    }

    // --- Crear servicios pre-cargados ---
    const servicesData = [
      {
        title: 'Desarrollo de aplicaciones web con React',
        category: 'Desarrollo Web',
        description: 'Creo aplicaciones web modernas y responsivas usando React y Node.js.',
        price: 150,
        provider: users[0], // Juan Developer
      },
      {
        title: 'API REST con NestJS y PostgreSQL',
        category: 'Backend',
        description: 'Desarrollo APIs robustas y escalables con NestJS, TypeORM y PostgreSQL.',
        price: 120,
        provider: users[0], // Juan Developer
      },
      {
        title: 'Diseño de logo y branding profesional',
        category: 'Diseño Gráfico',
        description: 'Diseño logos modernos, paletas de color e identidad visual corporativa.',
        price: 80,
        provider: users[1], // María Designer
      },
      {
        title: 'UI/UX para aplicaciones móviles',
        category: 'Diseño UI/UX',
        description: 'Prototipos y diseños de interfaces para apps iOS y Android en Figma.',
        price: 100,
        provider: users[1], // María Designer
      },
      {
        title: 'Gestión de redes sociales y contenido',
        category: 'Marketing Digital',
        description: 'Manejo de Instagram, Facebook y TikTok con estrategia de contenidos.',
        price: 60,
        provider: users[2], // Carlos Marketing
      },
      {
        title: 'Campaña publicitaria en Google Ads',
        category: 'Marketing Digital',
        description: 'Creo y optimizo campañas de Google Ads para maximizar tu ROI.',
        price: 90,
        provider: users[2], // Carlos Marketing
      },
    ];

    for (const serviceData of servicesData) {
      const service = this.servicesRepository.create({
        title: serviceData.title,
        category: serviceData.category,
        description: serviceData.description,
        price: serviceData.price,
        provider: serviceData.provider,
        providerId: serviceData.provider.id,
      });
      await this.servicesRepository.save(service);
      console.log(`✅ Servicio creado: ${serviceData.title}`);
    }

    console.log('🚀 Base de datos inicializada con datos de prueba.');
  }
}
