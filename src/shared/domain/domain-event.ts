import { IEvent } from '@nestjs/cqrs';
import { v4 as uuidv4 } from 'uuid';

export abstract class DomainEvent implements IEvent {
  readonly eventId: string;
  readonly occurredOn: Date;

  protected constructor() {
    this.eventId = uuidv4();
    this.occurredOn = new Date();
  }
}
