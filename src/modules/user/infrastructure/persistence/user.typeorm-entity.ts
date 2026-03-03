import { Column, Entity } from 'typeorm';
import { BaseTypeOrmEntity } from '../../../../infrastructure/database/base.typeorm-entity.js';

@Entity('users')
export class UserTypeOrmEntity extends BaseTypeOrmEntity {
  @Column({ unique: true })
  email!: string;

  @Column()
  name!: string;
}
