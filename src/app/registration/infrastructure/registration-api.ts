import {Injectable} from '@angular/core';
import {BaseApi} from '../../shared/infrastructure/base-api';
import {Attendee} from '../domain/model/attendee.entity';
import {Event} from '../domain/model/event.entity';
import {HttpClient} from '@angular/common/http';
import {AttendeesApiEndpoint} from './attendees-api-endpoint';
import {EventsApiEndpoint} from './events-api-endpoint';
import {Observable} from 'rxjs';

/**
 * Infrastructure facade for attendee and event endpoint operations.
 */
@Injectable({providedIn: 'root'})
export class RegistrationApi extends BaseApi {
  private readonly attendeesEndpoint:     AttendeesApiEndpoint;
  private readonly eventsEndpoint:  EventsApiEndpoint;

  /**
   * Creates an instance of RegistrationApi.
   * @param http - The HttpClient to be used for making API requests.
   */
  constructor(http: HttpClient) {
    super();
    this.attendeesEndpoint =    new AttendeesApiEndpoint(http);
    this.eventsEndpoint = new EventsApiEndpoint(http);
  }

  /**
   * Retrieves all attendees.
   * @returns Stream with the attendee collection.
   */
  getAttendees(): Observable<Attendee[]> {
    return this.attendeesEndpoint.getAll();
  }

  /**
   * Retrieves a single attendee by ID.
   * @param id - The ID of the attendee.
   * @returns An Observable of the Attendee object.
   */
  getAttendee(id: number): Observable<Attendee> {
    return this.attendeesEndpoint.getById(id);
  }

  /**
   * Creates a new attendee.
   * @param attendee - The attendee to create.
   * @returns An Observable of the created Attendee object.
   */
  createAttendee(attendee: Attendee): Observable<Attendee> {
    return this.attendeesEndpoint.create(attendee);
  }

  /**
   * Updates an existing attendee.
   * @param attendee - The attendee to update.
   * @returns An Observable of the updated Attendee object.
   */
  updateAttendee(attendee: Attendee): Observable<Attendee> {
    return this.attendeesEndpoint.update(attendee, attendee.id);
  }

  /**
   * Deletes a attendee by ID.
   * @param id - The ID of the attendee to delete.
   * @returns An Observable of void.
   */
  deleteAttendee(id: number): Observable<void> {
    return this.attendeesEndpoint.delete(id);
  }

  /**
   * Retrieves all events.
   * @returns Stream with the event collection.
   */
  getEvents(): Observable<Event[]> {
    return this.eventsEndpoint.getAll();
  }

  /**
   * Retrieves a single event by ID.
   * @param id - The ID of the event.
   * @returns An Observable of the Event object.
   */
  getEvent(id: number): Observable<Event> {
    return this.eventsEndpoint.getById(id);
  }

  /**
   * Creates a new event.
   * @param event - The event to create.
   * @returns An Observable of the created Event object.
   */
  createEvent(event: Event): Observable<Event> {
    return this.eventsEndpoint.create(event);
  }

  /**
   * Updates an existing event.
   * @param event - The event to update.
   * @returns An Observable of the updated Event object.
   */
  updateEvent(event: Event): Observable<Event> {
    return this.eventsEndpoint.update(event, event.id);
  }

  /**
   * Deletes a event by ID.
   * @param id - The ID of the event to delete.
   * @returns An Observable of void.
   */
  deleteEvent(id: number): Observable<void> {
    return this.eventsEndpoint.delete(id);
  }
}
