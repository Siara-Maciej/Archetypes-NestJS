import { ValueObject } from '../../../../shared/domain/index.js';

interface EmailProps {
  value: string;
}

export class Email extends ValueObject<EmailProps> {
  private constructor(props: EmailProps) {
    super(props);
  }

  static create(email: string): Email {
    if (!email || !email.includes('@')) {
      throw new Error('Invalid email address');
    }
    return new Email({ value: email.toLowerCase().trim() });
  }

  get value(): string {
    return this.props.value;
  }
}
