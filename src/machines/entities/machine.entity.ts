import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum MachineStatus {
  CREATING = 'creating',
  RUNNING = 'running',
  FAILED = 'failed',
}

@Entity('machines')
export class Machine {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  hostname: string;

  @Column()
  os: string;

  @Column()
  cpuCores: number;

  @Column()
  memorySize: number;

  @Column()
  diskSize: number;

  @Column({ type: 'enum', enum: MachineStatus, default: MachineStatus.CREATING })
  status: MachineStatus;

  @CreateDateColumn()
  createdAt: Date;
}