import { AggregateRoot, Identifier } from '../../../../shared/domain/index.js';
import { Email } from '../value-objects/email.vo.js';
import { UserCreatedEvent } from '../events/user-created.event.js';

interface UserProps {
  email: Email;
  name: string;
}

export class User extends AggregateRoot<UserProps> {
  private constructor(props: UserProps, id?: Identifier) {
    super(props, id);
  }

  static create(email: string, name: string): User {
    const emailVo = Email.create(email);
    const user = new User({ email: emailVo, name });
    user.addDomainEvent(
      new UserCreatedEvent(user.id.value, emailVo.value, name),
    );
    return user;
  }

  static reconstitute(id: string, email: string, name: string): User {
    const emailVo = Email.create(email);
    return new User({ email: emailVo, name }, new Identifier(id));
  }

  get email(): string {
    return this.props.email.value;
  }

  get name(): string {
    return this.props.name;
  }

  changeName(newName: string): void {
    this.props = { ...this.props, name: newName };
  }
}
