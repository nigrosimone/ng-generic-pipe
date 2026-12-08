/**
 * Compiled by check-min-angular.mjs with `ngc` of the oldest supported Angular, under
 * `strictTemplates`: it must compile cleanly. Use every public API here, with each syntax.
 */
import { Component } from '@angular/core';
import { NgGenericDirective, NgGenericPipe, NgGenericPipeModule } from 'ng-generic-pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgGenericPipe, NgGenericDirective],
  template: `
    <p>{{ ('Simone' | ngGenericPipe: sayHello).toUpperCase() }}</p>
    <p>{{ (2 | ngGenericPipe: join : 'a' : true).length }}</p>
    <p>{{ (3 | ngGenericPipe: double : time).toFixed(1) }}</p>
    <p>{{ (undefined | ngGenericPipe: answer).toFixed() }}</p>
    <p *ngGenericPipe="let fn; method: sayHello">{{ fn('Simone').toUpperCase() }}</p>
    <p *ngGenericPipe="let fn = ngGenericPipe; method: join">{{ fn(2, 'a', true).length }}</p>
    <ng-template ngGenericPipe [ngGenericPipeMethod]="double" let-fn>
      {{ fn(3).toFixed(1) }}
    </ng-template>
  `,
})
export class AppComponent {
  time = 0;
  answer = (): number => 42;
  double = (x: number): number => x * 2;

  sayHello(name: string): string {
    return `Hello! I'm ${name}.`;
  }

  join(x: number, y: string, z: boolean): string {
    return `${x}${y}${z}`;
  }
}

// the deprecated alias, as a module import
@Component({
  selector: 'app-legacy',
  standalone: true,
  imports: [NgGenericPipeModule],
  template: `{{ 'Simone' | ngGenericPipe: sayHello }}`,
})
export class LegacyComponent {
  sayHello = (name: string): string => `Hello! I'm ${name}.`;
}
