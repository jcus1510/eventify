import {Injectable} from '@angular/core';
import {BaseApi} from '../../shared/infrastructure/base-api';
import {Attendee} from '../domain/model/attendee.entity';
import {Event} from '../domain/model/event.entity';
import {HttpClient} from '@angular/common/http';
import {AttendeesApiEndpoint} from './attendees-api-endpoint';
import {EventsApiEndpoint} from './events-api-endpoint';
import {Observable} from 'rxjs';

/**
 * Infrastructure facade for attendee and category endpoint operations.
 */
@Injectable({providedIn: 'root'})
export class EventifyApi extends BaseApi {
  private readonly attendeesEndpoint:     AttendeesApiEndpoint;
  private readonly categoriesEndpoint:  EventsApiEndpoint;

  /**
   * Creates an instance of EventifyApi.
   * @param http - The HttpClient to be used for making API requests.
   */
  constructor(http: HttpClient) {
    super();
    this.attendeesEndpoint =    new AttendeesApiEndpoint(http);
    this.categoriesEndpoint = new EventsApiEndpoint(http);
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
   * Retrieves all categories.
   * @returns Stream with the category collection.
   */
  getEvents(): Observable<Event[]> {
    return this.categoriesEndpoint.getAll();
  }

  /**
   * Retrieves a single category by ID.
   * @param id - The ID of the category.
   * @returns An Observable of the Event object.
   */
  getEvent(id: number): Observable<Event> {
    return this.categoriesEndpoint.getById(id);
  }

  /**
   * Creates a new category.
   * @param category - The category to create.
   * @returns An Observable of the created Event object.
   */
  createEvent(category: Event): Observable<Event> {
    return this.categoriesEndpoint.create(category);
  }

  /**
   * Updates an existing category.
   * @param category - The category to update.
   * @returns An Observable of the updated Event object.
   */
  updateEvent(category: Event): Observable<Event> {
    return this.categoriesEndpoint.update(category, category.id);
  }

  /**
   * Deletes a category by ID.
   * @param id - The ID of the category to delete.
   * @returns An Observable of void.
   */
  deleteEvent(id: number): Observable<void> {
    return this.categoriesEndpoint.delete(id);
  }
}
