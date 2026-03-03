import { IRepository } from '../../../../shared/domain/index.js';
import { User } from '../entities/user.entity.js';

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');

export interface IUserRepository extends IRepository<User> {
  findByEmail(email: string): Promise<User | null>;
}
