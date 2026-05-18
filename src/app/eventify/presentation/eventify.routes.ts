import { Routes } from '@angular/router';

const attendeeList = () => import('./views/attendee-list/attendee-list').then((m) => m.AttendeeList);
const attendeeForm = () => import('./views/attendee-form/attendee-form').then((m) => m.AttendeeForm);
const categoryList = () =>
  import('./views/event-list/event-list').then((m) => m.EventList);
const categoryForm = () =>
  import('./views/event-form/event-form').then((m) => m.EventForm);

/**
 * Route tree for eventify presentation views.
 */
export const eventifyRoutes: Routes = [
  { path: 'attendees', loadComponent: attendeeList },
  { path: 'attendees/new', loadComponent: attendeeForm },
  { path: 'attendees/:id/edit', loadComponent: attendeeForm },
  { path: 'categories', loadComponent: categoryList },
  { path: 'categories/new', loadComponent: categoryForm },
  { path: 'categories/:id/edit', loadComponent: categoryForm },
];
