import { Controller, Post, Get, Body, Headers, Query } from '@nestjs/common';
import { MachinesService } from './machines.service';
import { CreateMachineDto } from './dto/create-machine.dto';

@Controller('machines')
export class MachinesController {
  constructor(private machinesService: MachinesService) {}

  @Post()
  create(
    @Body() dto: CreateMachineDto,
    @Headers('x-user-id') userId: string,
  ) {
    return this.machinesService.create(dto, userId);
  }

  @Get()
  findAll(
    @Headers('x-user-id') userId: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.machinesService.findAll(userId, page, limit);
  }
}