import { JsonPipe, AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, model, Signal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { interval, map, Observable, startWith } from 'rxjs';
import { NgLetDirective, NgSignalDirective } from 'ng-let';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [NgLetDirective, NgSignalDirective, FormsModule, AsyncPipe, JsonPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  timer$: Observable<number> = interval(1000).pipe(
    map((value) => value + 1),
    startWith(0),
  );
  model = model<string>('test');
  timerSig = signal(1);
  object: Signal<{ x: boolean; y: number; z: string }> = computed(() => ({
    x: this.model() === 'test',
    y: this.timerSig(),
    z: this.model(),
  }));
  orders = [
    { id: 1, customer: 'Rossi', total: 120 },
    { id: 2, customer: 'Bianchi', total: 80 },
  ];
  cart = signal([
    { id: 1, name: 'Pen', qty: 2 },
    { id: 2, name: 'Notebook', qty: 1 },
  ]);

  save(id: number, qty: number): void {
    this.cart.update((items) => items.map((item) => (item.id === id ? { ...item, qty } : item)));
  }
}
