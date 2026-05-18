import {Event} from './event.entity';

export class Attendee {
  get event(): Event | null {
    return this._event;
  }

  set event(value: Event | null) {
    this._event = value;
  }

  private _id: number;
  private _firstName: string;
  private _lastName: string;
  private _ticketIdentifier: string;
  private _checkedInAt: boolean;

  private _eventId: number;

  private _event: Event | null;

  constructor(attendee: {
    id: number;
    firstName: string;
    lastName: string;
    ticketIdentifier: string;
    checkedInAt: boolean;
    eventId: number;
    event?: Event | null;
  }) {
    this._id = attendee.id;
    this._firstName = attendee.firstName;
    this._lastName = attendee.lastName;
    this._ticketIdentifier = attendee.ticketIdentifier;
    this._checkedInAt = attendee.checkedInAt;

    this._eventId = attendee.eventId;
    this._event = attendee.event ?? null;
  }

  get id(): number {
    return this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  get firstName(): string {
    return this._firstName;
  }

  set firstName(value: string) {
    this._firstName = value;
  }

  get lastName(): string {
    return this._lastName;
  }

  set lastName(value: string) {
    this._lastName = value;
  }

  get ticketIdentifier(): string {
    return this._ticketIdentifier;
  }

  set ticketIdentifier(value: string) {
    this._ticketIdentifier = value;
  }

  get checkedInAt(): boolean {
    return this._checkedInAt;
  }

  set checkedInAt(value: boolean) {
    this._checkedInAt = value;
  }

  get eventId(): number {
    return this._eventId;
  }

  set eventId(value: number) {
    this._eventId = value;
  }
}
