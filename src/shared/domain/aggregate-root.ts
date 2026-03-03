import { AggregateRoot as NestAggregateRoot } from '@nestjs/cqrs';
import { Identifier } from './identifier.js';
import { DomainEvent } from './domain-event.js';

export abstract class AggregateRoot<TProps> extends NestAggregateRoot {
  protected readonly _id: Identifier;
  protected props: TProps;

  protected constructor(props: TProps, id?: Identifier) {
    super();
    this._id = id ?? new Identifier();
    this.props = props;
  }

  get id(): Identifier {
    return this._id;
  }

  protected addDomainEvent(event: DomainEvent): void {
    this.apply(event);
  }

  equals(other: AggregateRoot<TProps>): boolean {
    if (other === null || other === undefined) {
      return false;
    }
    if (this === other) {
      return true;
    }
    return this._id.equals(other._id);
  }
}
