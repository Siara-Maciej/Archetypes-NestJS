import { Identifier } from './identifier.js';

export abstract class Entity<TProps> {
  protected readonly _id: Identifier;
  protected props: TProps;

  protected constructor(props: TProps, id?: Identifier) {
    this._id = id ?? new Identifier();
    this.props = props;
  }

  get id(): Identifier {
    return this._id;
  }

  equals(other: Entity<TProps>): boolean {
    if (other === null || other === undefined) {
      return false;
    }
    if (this === other) {
      return true;
    }
    return this._id.equals(other._id);
  }
}
