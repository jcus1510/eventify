import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RegistrationStore } from '../../../application/registration.store';
import { Event } from '../../../domain/model/event.entity';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Creates and edits event entities.
 */
@Component({
  selector: 'app-event-form',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
    TranslatePipe,
  ],
  templateUrl: './event-form.html',
  styleUrl: './event-form.css',
})
export class EventForm {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private store = inject(RegistrationStore);

  /**
   * Form group for the event form.
   */
  form = this.fb.group({
    name: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  });

  /**
   * Indicates if the form is in edit mode.
   */
  isEdit = false;

  /**
   * The ID of the event being edited, or null for new events.
   */
  eventId: number | null = null;

  /**
   * Creates an instance of EventForm and initializes the form based on route parameters.
   */
  constructor() {
    this.route.params.subscribe((params) => {
      this.eventId = params['id'] ? +params['id'] : null;
      this.isEdit = !!this.eventId;
      if (this.isEdit && this.eventId) {
        let id = this.eventId;
        const event = this.store.getEventById(id)();
        if (event) {
          this.form.patchValue({ name: event.name });
        }
      }
    });
  }

  /**
   * Submits the form to create or update the event.
   */
  submit() {
    if (this.form.invalid) return;

    const event: Event = new Event({
      id: this.eventId ?? 0,
      name: this.form.value.name!,
    });

    if (this.isEdit) {
      this.store.updateEvent(event);
    } else {
      this.store.addEvent(event);
    }

    this.router.navigate(['registration/events']).then();
  }
}
