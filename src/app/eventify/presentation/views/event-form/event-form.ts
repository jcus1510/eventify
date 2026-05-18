import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventifyStore } from '../../../application/eventify.store';
import { Event } from '../../../domain/model/event.entity';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Creates and edits category entities.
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
  private store = inject(EventifyStore);

  /**
   * Form group for the category form.
   */
  form = this.fb.group({
    name: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
  });

  /**
   * Indicates if the form is in edit mode.
   */
  isEdit = false;

  /**
   * The ID of the category being edited, or null for new categories.
   */
  categoryId: number | null = null;

  /**
   * Creates an instance of EventForm and initializes the form based on route parameters.
   */
  constructor() {
    this.route.params.subscribe((params) => {
      this.categoryId = params['id'] ? +params['id'] : null;
      this.isEdit = !!this.categoryId;
      if (this.isEdit && this.categoryId) {
        let id = this.categoryId;
        const category = this.store.getEventById(id)();
        if (category) {
          this.form.patchValue({ name: category.name });
        }
      }
    });
  }

  /**
   * Submits the form to create or update the category.
   */
  submit() {
    if (this.form.invalid) return;

    const category: Event = new Event({
      id: this.categoryId ?? 0,
      name: this.form.value.name!,
    });

    if (this.isEdit) {
      this.store.updateEvent(category);
    } else {
      this.store.addEvent(category);
    }

    this.router.navigate(['eventify/categories']).then();
  }
}
