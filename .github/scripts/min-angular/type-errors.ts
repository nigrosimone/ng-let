/**
 * Compiled by check-min-angular.mjs with `ngc` of the oldest supported Angular, under
 * `strictTemplates`: every template line that ends with an `expect-error` HTML comment must be
 * reported, and nothing else. It proves that the template type checker still sees the types of
 * the directives' contexts there. Kept out of Prettier: it would move the comments to a line of
 * their own.
 */
import { Component } from '@angular/core';
import { NgLetDirective, NgSignalDirective } from 'ng-let';

@Component({
  selector: 'app-type-errors',
  standalone: true,
  imports: [NgLetDirective, NgSignalDirective],
  template: `
    <ng-container *ngLet="name as n">{{ n.length }}</ng-container> <!-- expect-error -->
    <div *ngSignal="count; let c">{{ c.set('five') }}</div> <!-- expect-error -->
    <div *ngSignal="false as open">{{ open().toFixed() }}</div> <!-- expect-error -->
  `,
})
export class TypeErrorsComponent {
  name: string | null = null;
  count = 5;
}
