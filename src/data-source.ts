import { DataSource } from 'typeorm';
import { Machine } from './machines/entities/machine.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'password',
  database: 'machine_db',
  entities: [Machine],
  migrations: ['src/migrations/*.ts'],
});