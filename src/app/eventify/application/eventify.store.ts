import {computed, Injectable, Signal, signal} from '@angular/core';
import {Attendee} from '../domain/model/attendee.entity';
import {Event} from '../domain/model/event.entity';
import {EventifyApi} from '../infrastructure/eventify-api';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {retry} from 'rxjs';

/**
 * Holds eventify application state and coordinates attendee/category application layer behavior.
 */
@Injectable({
  providedIn: 'root'
})
export class EventifyStore {
  /**
   * Computed signal for the count of attendees.
   */
  readonly attendeeCount = computed(() => this.attendees().length);

  /**
   * Computed signal for the count of categories.
   */
  readonly categoryCount = computed(() => this.categories().length);

  private readonly attendeesSignal = signal<Attendee[]>([]);

  /**
   * Readonly signal for the list of attendees.
   */
  readonly attendees = this.attendeesSignal.asReadonly();

  private readonly categoriesSignal = signal<Event[]>([]);

  /**
   * Readonly signal for the list of categories.
   */
  readonly categories = this.categoriesSignal.asReadonly();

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
   * Creates an instance of EventifyStore and loads initial data.
   * @param eventifyApi - The API service for eventify data.
   */
  constructor(private eventifyApi: EventifyApi) {
    this.loadEvents();
    this.loadAttendees();
  }

  /**
   * Selects a category by identifier.
   * @param id - Event identifier.
   * @returns Reactive selection for the requested category.
   */
  getEventById(id: number): Signal<Event | undefined> {
    return computed(() => id ? this.categories().find(c => c.id === id) : undefined);
  }

  /**
   * Selects a attendee by identifier.
   * @param id - Attendee identifier.
   * @returns Reactive selection for the requested attendee.
   */
  getAttendeeById(id: number): Signal<Attendee | undefined> {
    return computed(() => id ? this.attendees().find(c => c.id === id) : undefined);
  }

  /**
   * Adds a new attendee.
   * @param attendee - The attendee to add.
   */
  addAttendee(attendee: Attendee): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.eventifyApi.createAttendee(attendee).pipe(retry(2)).subscribe({
      next: createdAttendee => {
        createdAttendee = this.assignEventToAttendee(attendee);
        this.attendeesSignal.update(attendees => [...attendees, createdAttendee]);
        this.loadingSignal.set(false);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to create attendee'));
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Updates an existing attendee.
   * @param updatedAttendee - The attendee to update.
   */
  updateAttendee(updatedAttendee: Attendee): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.eventifyApi.updateAttendee(updatedAttendee).pipe(retry(2)).subscribe({
      next: attendee => {
        attendee = this.assignEventToAttendee(attendee);
        this.attendeesSignal.update(attendees =>
          attendees.map(c => c.id === attendee.id ? attendee : c)
        );
        this.loadingSignal.set(false);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to update attendee'));
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Deletes a attendee by ID.
   * @param id - The ID of the attendee to delete.
   */
  deleteAttendee(id: number): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.eventifyApi.deleteAttendee(id).pipe(retry(2)).subscribe({
      next: () => {
        this.attendeesSignal.update(attendees => attendees.filter(c => c.id !== id));
        this.loadingSignal.set(false);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to delete attendee'));
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Adds a new category.
   * @param category - The category to add.
   */
  addEvent(category: Event): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.eventifyApi.createEvent(category).pipe(retry(2)).subscribe({
      next: createdEvent => {
        this.categoriesSignal.update(categories => [...categories, createdEvent]);
        this.loadingSignal.set(false);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to create category'));
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Updates an existing category.
   * @param updatedEvent - The category to update.
   */
  updateEvent(updatedEvent: Event): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.eventifyApi.updateEvent(updatedEvent).pipe(retry(2)).subscribe({
      next: category => {
        this.categoriesSignal.update(categories =>
          categories.map(c => c.id === category.id ? category : c)
        );
        this.loadingSignal.set(false);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to update category'));
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Deletes a category by ID.
   * @param id - The ID of the category to delete.
   */
  deleteEvent(id: number): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.eventifyApi.deleteEvent(id).pipe(retry(2)).subscribe({
      next: () => {
        this.categoriesSignal.update(categories => categories.filter(c => c.id !== id));
        this.loadingSignal.set(false);
        this.errorSignal.set(null);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to delete category'));
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Loads all attendees from the API.
   */
  private loadAttendees(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.eventifyApi.getAttendees().pipe(takeUntilDestroyed()).subscribe({
      next: attendees => {
        console.log(attendees);
        this.attendeesSignal.set(attendees);
        this.loadingSignal.set(false);
        this.errorSignal.set(null);
        this.assignEventsToAttendees();
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to load attendees'));
        this.loadingSignal.set(false);
      }
    });
  }

  /**
   * Loads all categories from the API.
   */
  private loadEvents(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);
    this.eventifyApi.getEvents().pipe(takeUntilDestroyed()).subscribe({
      next: categories => {
        this.categoriesSignal.set(categories);
        this.loadingSignal.set(false);
        this.errorSignal.set(null);
      },
      error: err => {
        this.errorSignal.set(this.formatError(err, 'Failed to load categories'));
        this.loadingSignal.set(false);
      }
    });
  }

  private assignEventsToAttendees(): void {
    this.attendeesSignal.update(attendees => attendees.map(attendee => this.assignEventToAttendee(attendee)));
  }

  private assignEventToAttendee(attendee: Attendee): Attendee {
    const categoryId = attendee.categoryId ?? 0;
    attendee.category = categoryId ? this.getEventById(categoryId)() ?? null : null;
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
      return error.message.includes('Resource not found') ? `${fallback}: Not found` : error.message;
    }
    return fallback;
  }
}
