import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RegistrationStore } from '../../../application/registration.store';
import { Attendee } from '../../../domain/model/attendee.entity';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatInput } from '@angular/material/input';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Creates and edits attendee entities.
 */
@Component({
  selector: 'app-attendee-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule,
    MatInput,
    TranslatePipe,
  ],
  templateUrl: './attendee-form.html',
  styleUrl: './attendee-form.css',
})
export class AttendeeForm {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private store = inject(RegistrationStore);

  /**
   * Form-group for the attendee form.
   */
  form = this.fb.group({
    title: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
    description: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    eventId: new FormControl<number | null>(null),
  });

  /**
   * Signal for the list of events.
   */
  events = this.store.events;

  /**
   * Indicates if the form is in edit mode.
   */
  isEdit = false;

  /**
   * The ID of the attendee being edited, or null for new attendees.
   */
  attendeeId: number | null = null;

  /**
   * Creates an instance of AttendeeForm and initializes the form based on route parameters.
   */
  constructor() {
    this.route.params.subscribe((params) => {
      this.attendeeId = params['id'] ? +params['id'] : null;
      this.isEdit = !!this.attendeeId;
      if (this.isEdit && this.attendeeId) {
        let id = this.attendeeId;
        const attendee = this.store.getAttendeeById(id)();
        if (attendee) {
          this.form.patchValue({
            title: attendee.title,
            description: attendee.description,
            eventId: attendee.eventId,
          });
        }
      }
    });
  }

  /**
   * Submits the form to create or update the attendee.
   */
  submit() {
    if (this.form.invalid) return;
    const attendee: Attendee = new Attendee({
      id: this.attendeeId ?? 0,
      title: this.form.value.title!,
      description: this.form.value.description!,
      eventId: this.form.value.eventId ?? 0,
    });

    if (this.isEdit) {
      this.store.updateAttendee(attendee);
    } else {
      this.store.addAttendee(attendee);
    }

    this.router.navigate(['registration/attendees']).then();
  }
}
