import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './presentation/user.controller.js';
import { UserTypeOrmEntity } from './infrastructure/persistence/user.typeorm-entity.js';
import { UserTypeOrmRepository } from './infrastructure/persistence/user.typeorm-repository.js';
import { USER_REPOSITORY } from './domain/repositories/user.repository.interface.js';
import { CreateUserHandler } from './application/commands/create-user.handler.js';
import { GetUserHandler } from './application/queries/get-user.handler.js';
import { UserCreatedHandler } from './application/events/user-created.handler.js';

const commandHandlers = [CreateUserHandler];
const queryHandlers = [GetUserHandler];
const eventHandlers = [UserCreatedHandler];

@Module({
  imports: [CqrsModule, TypeOrmModule.forFeature([UserTypeOrmEntity])],
  controllers: [UserController],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: UserTypeOrmRepository,
    },
    ...commandHandlers,
    ...queryHandlers,
    ...eventHandlers,
  ],
})
export class UserModule {}
