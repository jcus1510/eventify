import { AfterViewChecked, Component, computed, inject, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { RegistrationStore } from '../../../application/registration.store';
import { MatError } from '@angular/material/form-field';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { MatIcon } from '@angular/material/icon';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';

/**
 * Displays the event collection with table actions.
 */
@Component({
  selector: 'app-event-list',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatError,
    MatProgressSpinner,
    TranslatePipe,
    MatIcon,
    MatPaginator,
    MatSort,
    MatSortHeader,
  ],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList implements AfterViewChecked {
  readonly store = inject(RegistrationStore);
  protected router = inject(Router);

  /**
   * Columns to display in the table.
   */
  displayedColumns: string[] = ['id', 'name', 'actions'];

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  /**
   * Computed data source for the table.
   */
  dataSource = computed(() => {
    const source = new MatTableDataSource(this.store.events());
    source.sort = this.sort;
    source.paginator = this.paginator;
    return source;
  });

  /**
   * Navigates to the edit page for a event.
   * @param id - The ID of the event to edit.
   */
  editEvent(id: number) {
    this.router.navigate(['registration/events', id, 'edit']).then();
  }

  /**
   * Deletes a event by ID.
   * @param id - The ID of the event to delete.
   */
  deleteEvent(id: number) {
    this.store.deleteEvent(id);
  }

  /**
   * Navigates to the new event form.
   */
  navigateToNew() {
    this.router.navigate(['registration/events/new']).then();
  }

  /**
   * Lifecycle hook to update paginator and sort after view checked.
   */
  ngAfterViewChecked() {
    if (this.dataSource().paginator !== this.paginator) {
      this.dataSource().paginator = this.paginator;
    }
    if (this.dataSource().sort !== this.sort) {
      this.dataSource().sort = this.sort;
    }
  }
}
