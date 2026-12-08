/**
 * Compiled by check-min-angular.mjs with `ngc` of the oldest supported Angular, under
 * `strictTemplates`: every template line that ends with an `expect-error` HTML comment must be
 * reported, and nothing else. It proves that the template type checker still sees the types the
 * pipe infers from the method and the type of the directive context. Kept out of Prettier: it
 * would move the comments to a line of their own.
 */
import { Component } from '@angular/core';
import { NgGenericDirective, NgGenericPipe } from 'ng-generic-pipe';

@Component({
  selector: 'app-type-errors',
  standalone: true,
  imports: [NgGenericPipe, NgGenericDirective],
  template: `
    <p>{{ 'two' | ngGenericPipe: double }}</p> <!-- expect-error -->
    <p>{{ 2 | ngGenericPipe: join : 5 : true }}</p> <!-- expect-error -->
    <p>{{ (2 | ngGenericPipe: double).toUpperCase() }}</p> <!-- expect-error -->
    <p>{{ (2 | ngGenericPipe: join : 'a' : true).toFixed() }}</p> <!-- expect-error -->
    <p *ngGenericPipe="let fn; method: double">{{ fn('two') }}</p> <!-- expect-error -->
    <p *ngGenericPipe="let fn; method: double">{{ fn(2).toUpperCase() }}</p> <!-- expect-error -->
    <ng-template ngGenericPipe [ngGenericPipeMethod]="join" let-fn>{{ fn(2, 5, true) }}</ng-template> <!-- expect-error -->
    <p>{{ 2 | ngGenericPipe: double }}</p>
  `,
})
export class TypeErrorsComponent {
  double = (x: number): number => x * 2;

  join(x: number, y: string, z: boolean): string {
    return `${x}${y}${z}`;
  }
}
