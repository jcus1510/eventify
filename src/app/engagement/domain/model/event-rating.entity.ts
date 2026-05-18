import { Event } from '../../../registration/domain/model/event.entity';
import { Attendee } from '../../../registration/domain/model/attendee.entity';

/**
 * Represents a attendee event in the registration domain model.
 */
export class EventRating {
  private _id: number;
  private _eventId: number;
  private _attendeeId: number;
  private _rating: string;
  private _ratedAt: boolean;

  private _event: Event | null;
  private _attendee: Attendee | null;

  constructor(props: {
    id: number;
    eventId: number;
    attendeeId: number;
    rating: string;
    ratedAt: boolean;
    event?: Event | null;
    attendee?: Attendee | null;
  }) {
    this._id = props.id;
    this._eventId = props.eventId;
    this._attendeeId = props.attendeeId;
    this._rating = props.rating;
    this._ratedAt = props.ratedAt;
    this._event = props.event ?? null;
    this._attendee = props.attendee ?? null;
  }

  get event(): Event | null {
    return this._event;
  }

  set event(value: Event | null) {
    this._event = value;
  }
  get attendee(): Attendee | null {
    return this._attendee;
  }

  set attendee(value: Attendee | null) {
    this._attendee = value;
  }

  get id(): number {
    return this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  get eventId(): number {
    return this._eventId;
  }

  set eventId(value: number) {
    this._eventId = value;
  }
  get attendeeId(): number {
    return this._attendeeId;
  }

  set attendeeId(value: number) {
    this._attendeeId = value;
  }

  get ratedAt(): boolean {
    return this._ratedAt;
  }
  set ratedAt(value: boolean) {
    this._ratedAt = value;
  }

  get rating(): string {
    return this._rating;
  }

  set rating(value: string) {
    this._rating = value;
  }
}
