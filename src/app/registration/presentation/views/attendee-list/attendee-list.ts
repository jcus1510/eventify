import { AfterViewChecked, Component, computed, inject, ViewChild } from '@angular/core';
import { RegistrationStore } from '../../../application/registration.store';
import { Router } from '@angular/router';
import { MatError } from '@angular/material/form-field';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource,
} from '@angular/material/table';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { TranslatePipe } from '@ngx-translate/core';
import { MatIcon } from '@angular/material/icon';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';

/**
 * Displays the attendee collection with table actions.
 */
@Component({
  selector: 'app-attendee-list',
  imports: [
    MatError,
    MatTable,
    MatHeaderCellDef,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatCell,
    MatHeaderRowDef,
    MatRowDef,
    MatButton,
    MatHeaderRow,
    MatRow,
    MatProgressSpinner,
    TranslatePipe,
    MatIcon,
    MatIconButton,
    MatSort,
    MatSortHeader,
    MatPaginator,
  ],
  templateUrl: './attendee-list.html',
  styleUrl: './attendee-list.css',
})
export class AttendeeList implements AfterViewChecked {
  readonly store = inject(RegistrationStore);
  protected router = inject(Router);

  /**
   * Columns to display in the table.
   */
  displayedColumns: string[] = ['id', 'title', 'description', 'event', 'actions'];

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  /**
   * Computed data source for the table.
   */
  dataSource = computed(() => {
    const source = new MatTableDataSource(this.store.attendees());
    source.sort = this.sort;
    source.paginator = this.paginator;
    return source;
  });

  /**
   * Navigates to the edit page for a attendee.
   * @param id - The ID of the attendee to edit.
   */
  editAttendee(id: number) {
    this.router.navigate(['registration/attendees', id, 'edit']).then();
  }

  /**
   * Deletes a attendee by ID.
   * @param id - The ID of the attendee to delete.
   */
  deleteAttendee(id: number) {
    this.store.deleteAttendee(id);
  }

  /**
   * Navigates to the new attendee form.
   */
  navigateToNew() {
    this.router.navigate(['registration/attendees/new']).then();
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
