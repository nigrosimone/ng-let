/**
 * Compiled by check-min-angular.mjs with `ngc` of the oldest supported Angular, under
 * `strictTemplates`: it must compile cleanly. Use every public directive here, with each syntax.
 */
import { Component } from '@angular/core';
import { NgLetContext, NgLetDirective, NgSignalContext, NgSignalDirective } from 'ng-let';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgLetDirective, NgSignalDirective],
  template: `
    <ng-container *ngLet="a + b; let total">{{ total.toFixed(1) }}</ng-container>
    <ng-container *ngLet="name as n">{{ n?.length }}</ng-container>
    <div *ngSignal="false as open">
      <button (click)="open.set(!open())">{{ open() ? 'hide' : 'show' }}</button>
    </div>
    <div *ngSignal="count; let c">
      <button (click)="c.update(increment)">{{ c() }}</button>
    </div>
  `,
})
export class AppComponent {
  a = 1;
  b = 2;
  name: string | null = null;
  count = 5;
  increment = (value: number): number => value + 1;
}

export type Contexts = [NgLetContext<number>, NgSignalContext<boolean>];
