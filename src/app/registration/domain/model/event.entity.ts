import {BaseEntity} from '../../../shared/infrastructure/base-entity';

/**
 * Represents a attendee event in the registration domain model.
 */
export class Event implements BaseEntity {
  private _id: number;
  private _name: string;
  private _description: string;
  private _scheduledAt: string;

  constructor(props: {
    id: number;
    name: string;
    description: string;
    scheduledAt: string }) {
    this._id = props.id;
    this._name = props.name;
    this._description = props.description;
    this._scheduledAt = props.scheduledAt;
  }

  get id(): number {
    return this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  get name(): string {
    return this._name;
  }

  set name(value: string) {
    this._name = value;
  }

  get description(): string {
    return this._description;
  }
  set description(value: string) {
    this._description = value;
  }

  get scheduledAt(): string {
    return this._scheduledAt;
  }
  set scheduledAt(value: string) {
    this._scheduledAt = value;
  }
}
