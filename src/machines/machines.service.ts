import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Machine, MachineStatus } from './entities/machine.entity';
import { CreateMachineDto } from './dto/create-machine.dto';

@Injectable()
export class MachinesService {
  constructor(
    @InjectRepository(Machine)
    private machineRepo: Repository<Machine>,
  ) {}

  async create(dto: CreateMachineDto, userId: string) {
    try {
      const machine = this.machineRepo.create({
        ...dto,
        userId,
        status: MachineStatus.CREATING,
      });

      await this.machineRepo.save(machine);

      // محاكاة عملية إنشاء الـ VM
      await this.simulateVMCreation(machine.id);

      return machine;
    } catch (error) {
      throw new InternalServerErrorException('Failed to create machine');
    }
  }

  async findAll(userId: string, page: number = 1, limit: number = 10) {
    const [machines, total] = await this.machineRepo.findAndCount({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: machines,
      total,
      page,
      lastPage: Math.ceil(total / limit),
    };
  }

  private async simulateVMCreation(machineId: string) {
    // محاكاة وقت الإنشاء
    setTimeout(async () => {
      await this.machineRepo.update(machineId, { status: MachineStatus.RUNNING });
    }, 3000);
  }
}