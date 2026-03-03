import { User } from '../../domain/entities/user.entity.js';
import { UserTypeOrmEntity } from '../persistence/user.typeorm-entity.js';

export class UserMapper {
  static toDomain(entity: UserTypeOrmEntity): User {
    return User.reconstitute(entity.id, entity.email, entity.name);
  }

  static toPersistence(user: User): Partial<UserTypeOrmEntity> {
    return {
      id: user.id.value,
      email: user.email,
      name: user.name,
    };
  }
}
