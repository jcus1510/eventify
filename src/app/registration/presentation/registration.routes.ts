import { Routes } from '@angular/router';

const attendeeList = () => import('./views/attendee-list/attendee-list').then((m) => m.AttendeeList);
const attendeeForm = () => import('./views/attendee-form/attendee-form').then((m) => m.AttendeeForm);
const eventList = () =>
  import('./views/event-list/event-list').then((m) => m.EventList);
const eventForm = () =>
  import('./views/event-form/event-form').then((m) => m.EventForm);

/**
 * Route tree for registration presentation views.
 */
export const registrationRoutes: Routes = [
  { path: 'attendees', loadComponent: attendeeList },
  { path: 'attendees/new', loadComponent: attendeeForm },
  { path: 'attendees/:id/edit', loadComponent: attendeeForm },
  { path: 'events', loadComponent: eventList },
  { path: 'events/new', loadComponent: eventForm },
  { path: 'events/:id/edit', loadComponent: eventForm },
];
