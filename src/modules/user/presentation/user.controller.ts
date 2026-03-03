import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  Post,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateUserDto } from '../application/dto/create-user.dto.js';
import { UserResponseDto } from '../application/dto/user-response.dto.js';
import { CreateUserCommand } from '../application/commands/create-user.command.js';
import { GetUserQuery } from '../application/queries/get-user.query.js';

@Controller('users')
export class UserController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  async create(@Body() dto: CreateUserDto): Promise<{ id: string }> {
    const id = await this.commandBus.execute<CreateUserCommand, string>(
      new CreateUserCommand(dto.email, dto.name),
    );
    return { id };
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<UserResponseDto> {
    const user = await this.queryBus.execute<GetUserQuery, UserResponseDto | null>(
      new GetUserQuery(id),
    );
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }
}
