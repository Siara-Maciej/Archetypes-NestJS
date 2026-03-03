import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { Inject } from '@nestjs/common';
import { GetUserQuery } from './get-user.query.js';
import { USER_REPOSITORY } from '../../domain/repositories/user.repository.interface.js';
import type { IUserRepository } from '../../domain/repositories/user.repository.interface.js';
import { UserResponseDto } from '../dto/user-response.dto.js';

@QueryHandler(GetUserQuery)
export class GetUserHandler implements IQueryHandler<GetUserQuery> {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(query: GetUserQuery): Promise<UserResponseDto | null> {
    const user = await this.userRepository.findById(query.userId);
    if (!user) {
      return null;
    }

    const dto = new UserResponseDto();
    dto.id = user.id.value;
    dto.email = user.email;
    dto.name = user.name;
    return dto;
  }
}
