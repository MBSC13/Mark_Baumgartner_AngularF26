import { Directive, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../Components/confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'ask($event)'
  }
})
export class Confirm {
  message = input.required<string>({ alias: 'appConfirm' });
  confirmed = output<void>();

  private dialog = inject(MatDialog);

  ask(event: Event): void {
    event.stopPropagation();
    this.dialog
      .open(ConfirmDialog, { data: { message: this.message() }})
      .afterClosed()
      .subscribe((ok) => {
      if (ok) {
      this.confirmed.emit();
      }
      });
  }
}
