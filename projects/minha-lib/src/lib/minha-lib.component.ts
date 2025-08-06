import { Component, Input } from '@angular/core';

@Component({
  selector: 'lib-minha-lib',
  standalone: false,
  template: `
    <button [style.background]="cor">{{ texto }}</button>,
  `,
  styles: ``
})
export class MinhaLibComponent {
  @Input() texto = 'Clique';
  @Input() cor = 'blue';
}
