import { computed, Injectable, Signal, signal } from '@angular/core';
import { Attendee } from '../domain/model/attendee.entity';
import { Event } from '../domain/model/event.entity';
import { engagement } from '../infrastructure/engagement-api';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { retry } from 'rxjs';

/**
 * Holds registration application state and coordinates attendee/event application layer behavior.
 */
@Injectable({
  providedIn: 'root',
})
export class RegistrationStore {
  /**
   * Computed signal for the count of attendees.
   */
  readonly attendeeCount = computed(() => this.attendees().length);

  /**
   * Computed signal for the count of events.
   */
  readonly eventCount = computed(() => this.events().length);

  private readonly attendeesSignal = signal<Attendee[]>([]);

  /**
   * Readonly signal for the list of attendees.
   */
  readonly attendees = this.attendeesSignal.asReadonly();

  private readonly eventsSignal = signal<Event[]>([]);

  /**
   * Readonly signal for the list of events.
   */
  readonly events = this.eventsSignal.asReadonly();

  private readonly loadingSignal = signal<boolean>(false);

  /**
   * Readonly signal indicating if data is loading.
   */
  readonly loading = this.loadingSignal.asReadonly();

  private readonly errorSignal = signal<string | null>(null);

  /**
   * Readonly signal for the current error message.
   */
  readonly error = this.errorSignal.asReadonly();

  /**
   * Creates an instance of RegistrationStore and loads initial data.
   * @param registrationApi - The API service for registration data.
   */
  constructor(private registrationApi: RegistrationApi) {
    this.loadEvents();
    this.loadAttendees();
  }

  /**
   * Selects a event by identifier.
   * @param id - Event identifier.
   * @returns Reactive selection for the requested event.
   */
  getEventById(id: number): Signal<Event | undefined> {
    return computed(() => (id ? this.events().find((c) => c.id === id) : undefined));
  }

  /**
   * Selects a attendee by identifier.
   * @param id - Attendee identifier.
   * @returns Reactive selection for the requested attendee.
   */
  getAttendeeById(id: number): Signal<Attendee | undefined> {
    return computed(() => (id ? this.attendees().find((c) => c.id === id) : undefined));
  }

  /**
   * Adds a new attendee.
   * @param attendee - The attendee to add.
   */
  addAttendee(attendee: Attendee): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.registrationApi
      .createAttendee(attendee)
      .pipe(retry(2))
      .subscribe({
        next: (createdAttendee) => {
          createdAttendee = this.assignEventToAttendee(attendee);
          this.attendeesSignal.update((attendees) => [...attendees, createdAttendee]);
          this.loadingSignal.set(false);
        },
        error: (err) => {
          this.errorSignal.set(this.formatError(err, 'Failed to create attendee'));
          this.loadingSignal.set(false);
        },
      });
  }

  /**
   * Updates an existing attendee.
   * @param updatedAttendee - The attendee to update.
   */
  updateAttendee(updatedAttendee: Attendee): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.registrationApi
      .updateAttendee(updatedAttendee)
      .pipe(retry(2))
      .subscribe({
        next: (attendee) => {
          attendee = this.assignEventToAttendee(attendee);
          this.attendeesSignal.update((attendees) =>
            attendees.map((c) => (c.id === attendee.id ? attendee : c)),
          );
          this.loadingSignal.set(false);
        },
        error: (err) => {
          this.errorSignal.set(this.formatError(err, 'Failed to update attendee'));
          this.loadingSignal.set(false);
        },
      });
  }

  /**
   * Deletes a attendee by ID.
   * @param id - The ID of the attendee to delete.
   */
  deleteAttendee(id: number): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.registrationApi
      .deleteAttendee(id)
      .pipe(retry(2))
      .subscribe({
        next: () => {
          this.attendeesSignal.update((attendees) => attendees.filter((c) => c.id !== id));
          this.loadingSignal.set(false);
        },
        error: (err) => {
          this.errorSignal.set(this.formatError(err, 'Failed to delete attendee'));
          this.loadingSignal.set(false);
        },
      });
  }

  /**
   * Adds a new event.
   * @param event - The event to add.
   */
  addEvent(event: Event): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.registrationApi
      .createEvent(event)
      .pipe(retry(2))
      .subscribe({
        next: (createdEvent) => {
          this.eventsSignal.update((events) => [...events, createdEvent]);
          this.loadingSignal.set(false);
        },
        error: (err) => {
          this.errorSignal.set(this.formatError(err, 'Failed to create event'));
          this.loadingSignal.set(false);
        },
      });
  }

  /**
   * Updates an existing event.
   * @param updatedEvent - The event to update.
   */
  updateEvent(updatedEvent: Event): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.registrationApi
      .updateEvent(updatedEvent)
      .pipe(retry(2))
      .subscribe({
        next: (event) => {
          this.eventsSignal.update((events) => events.map((c) => (c.id === event.id ? event : c)));
          this.loadingSignal.set(false);
        },
        error: (err) => {
          this.errorSignal.set(this.formatError(err, 'Failed to update event'));
          this.loadingSignal.set(false);
        },
      });
  }

  /**
   * Deletes a event by ID.
   * @param id - The ID of the event to delete.
   */
  deleteEvent(id: number): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.registrationApi
      .deleteEvent(id)
      .pipe(retry(2))
      .subscribe({
        next: () => {
          this.eventsSignal.update((events) => events.filter((c) => c.id !== id));
          this.loadingSignal.set(false);
          this.errorSignal.set(null);
        },
        error: (err) => {
          this.errorSignal.set(this.formatError(err, 'Failed to delete event'));
          this.loadingSignal.set(false);
        },
      });
  }

  /**
   * Loads all attendees from the API.
   */
  private loadAttendees(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.registrationApi
      .getAttendees()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (attendees) => {
          console.log(attendees);
          this.attendeesSignal.set(attendees);
          this.loadingSignal.set(false);
          this.errorSignal.set(null);
          this.assignEventsToAttendees();
        },
        error: (err) => {
          this.errorSignal.set(this.formatError(err, 'Failed to load attendees'));
          this.loadingSignal.set(false);
        },
      });
  }

  /**
   * Loads all events from the API.
   */
  private loadEvents(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.registrationApi
      .getEvents()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (events) => {
          this.eventsSignal.set(events);
          this.loadingSignal.set(false);
          this.errorSignal.set(null);
        },
        error: (err) => {
          this.errorSignal.set(this.formatError(err, 'Failed to load events'));
          this.loadingSignal.set(false);
        },
      });
  }

  private assignEventsToAttendees(): void {
    this.attendeesSignal.update((attendees) =>
      attendees.map((attendee) => this.assignEventToAttendee(attendee)),
    );
  }

  private assignEventToAttendee(attendee: Attendee): Attendee {
    const eventId = attendee.eventId ?? 0;
    attendee.event = eventId ? (this.getEventById(eventId)() ?? null) : null;
    return attendee;
  }

  /**
   * Normalizes unknown errors into a display-friendly message.
   * @param error - Source error.
   * @param fallback - Default message when details are unavailable.
   * @returns Normalized message.
   */
  private formatError(error: any, fallback: string): string {
    if (error instanceof Error) {
      return error.message.includes('Resource not found')
        ? `${fallback}: Not found`
        : error.message;
    }
    return fallback;
  }
}
