import { Directive, input, output } from '@angular/core';

@Directive({
  selector: '[appConfirm]',
  host: {
    '(click)': 'onClick()'
  }
})
export class Confirm {
  question = input('', { alias: 'appConfirm' });
  confirmed = output();

  onClick() {
    if (window.confirm(this.question()))
      this.confirmed.emit();
  }
}
