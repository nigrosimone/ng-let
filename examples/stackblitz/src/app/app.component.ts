import { AsyncPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { interval, map, Observable, startWith } from 'rxjs';
import { NgLetDirective, NgSignalDirective } from 'ng-let';

interface CartItem {
  id: number;
  name: string;
  qty: number;
}

@Component({
  selector: 'app-root',
  imports: [NgLetDirective, NgSignalDirective, AsyncPipe],
  template: `
    <h2>*ngLet</h2>
    <!-- the observable is subscribed once, then reused as a local variable.
         the ?? 0 is there because *ngLet renders before the first value arrives -->
    <ng-container *ngLet="(ticks$ | async) ?? 0 as tick">
      <p>tick: {{ tick }}</p>
      <p>doubled: {{ tick * 2 }}</p>
      <p>even: {{ tick % 2 === 0 }}</p>
    </ng-container>

    <h2>*ngSignal</h2>
    <!-- every row has its own writable signal, reset when the saved qty changes -->
    @for (item of cart(); track item.id) {
      <div *ngSignal="item.qty as qty">
        {{ item.name }}
        <button (click)="qty.set(qty() - 1)" [disabled]="qty() <= 1">-</button>
        {{ qty() }}
        <button (click)="qty.set(qty() + 1)">+</button>
        <button (click)="save(item.id, qty())" [disabled]="qty() === item.qty">Save</button>
      </div>
    }

    <ng-container *ngSignal="false as visible">
      <p>
        <input [type]="visible() ? 'text' : 'password'" value="secret" />
        <button (click)="visible.set(!visible())">{{ visible() ? 'Hide' : 'Show' }}</button>
      </p>
    </ng-container>
  `,
})
export class AppComponent {
  ticks$: Observable<number> = interval(1000).pipe(
    map((value) => value + 1),
    startWith(0),
  );

  cart = signal<CartItem[]>([
    { id: 1, name: 'Pen', qty: 2 },
    { id: 2, name: 'Notebook', qty: 1 },
  ]);

  save(id: number, qty: number): void {
    this.cart.update((items) => items.map((item) => (item.id === id ? { ...item, qty } : item)));
  }
}
