import { ChangeDetectionStrategy, Component, signal, WritableSignal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgSignalContext, NgSignalDirective } from '../public-api';

const text = (fixture: ComponentFixture<unknown>): string =>
  ((fixture.nativeElement as HTMLElement).textContent ?? '').replace(/\s+/g, ' ').trim();

const click = (fixture: ComponentFixture<unknown>, selector: string, index = 0): void => {
  (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(selector)[index].click();
  fixture.detectChanges();
};

interface Order {
  id: number;
  customer: string;
  total: number;
}

interface CartItem {
  id: number;
  name: string;
  qty: number;
}

describe('NgSignalDirective', () => {
  it('toggles a password field visibility, with the `as` syntax and OnPush', () => {
    @Component({
      template: `<ng-container *ngSignal="false as visible">
        <input [type]="visible() ? 'text' : 'password'" />
        <button (click)="visible.set(!visible())">{{ visible() ? 'hide' : 'show' }}</button>
      </ng-container>`,
      imports: [NgSignalDirective],
      changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class TestComponent {}

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    const input = (fixture.nativeElement as HTMLElement).querySelector('input')!;
    expect(input.type).toBe('password');
    click(fixture, 'button');
    expect(input.type).toBe('text');
    expect(text(fixture)).toBe('hide');
  });

  it('selects a tab, with the `let` syntax', () => {
    @Component({
      template: `<ng-container *ngSignal="'info'; let tab">
        <button (click)="tab.set('info')">info</button>
        <button (click)="tab.set('history')">history</button>
        <p>{{ tab() === 'info' ? 'customer info' : 'order history' }}</p>
      </ng-container>`,
      imports: [NgSignalDirective],
    })
    class TestComponent {}

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    expect(text(fixture)).toContain('customer info');
    click(fixture, 'button', 1);
    expect(text(fixture)).toContain('order history');
  });

  it('exposes the same signal under `$implicit` and under `ngSignal`', () => {
    @Component({
      template: `<ng-container *ngSignal="'info'; let a; ngSignal as b">{{
        a === b
      }}</ng-container>`,
      imports: [NgSignalDirective],
    })
    class TestComponent {}

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    expect(text(fixture)).toBe('true');
  });

  it('keeps the expanded state of each row of a @for separate', () => {
    @Component({
      template: `@for (order of orders; track order.id) {
        <div class="row" *ngSignal="false as expanded">
          <button (click)="expanded.set(!expanded())">{{ order.customer }}</button>
          @if (expanded()) {
            <span>[total {{ order.total }}]</span>
          }
        </div>
      }`,
      imports: [NgSignalDirective],
    })
    class TestComponent {
      orders: Order[] = [
        { id: 1, customer: 'Rossi', total: 120 },
        { id: 2, customer: 'Bianchi', total: 80 },
        { id: 3, customer: 'Verdi', total: 45 },
      ];
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    click(fixture, 'button', 0);
    click(fixture, 'button', 2);
    const rows = (): string[] =>
      [...(fixture.nativeElement as HTMLElement).querySelectorAll('.row')].map((row) =>
        (row.textContent ?? '').trim(),
      );
    expect(rows()).toEqual(['Rossi[total 120]', 'Bianchi', 'Verdi[total 45]']);
    click(fixture, 'button', 0);
    expect(rows()).toEqual(['Rossi', 'Bianchi', 'Verdi[total 45]']);
  });

  it('edits a cart quantity locally, until the server sends a new one', () => {
    @Component({
      template: `<ng-container *ngSignal="item().qty as qty">
        <button (click)="qty.set(qty() + 1)">+</button>
        {{ item().name }} x{{ qty() }} | {{ note() }}
      </ng-container>`,
      imports: [NgSignalDirective],
    })
    class TestComponent {
      item = signal<CartItem>({ id: 1, name: 'pen', qty: 2 });
      note = signal('');
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    click(fixture, 'button');
    click(fixture, 'button');
    expect(text(fixture)).toContain('pen x4');

    // an unrelated change detection does not lose the local edit
    fixture.componentInstance.note.set('saving');
    fixture.detectChanges();
    expect(text(fixture)).toContain('pen x4 | saving');

    // a new quantity from the server resets it
    fixture.componentInstance.item.set({ id: 1, name: 'pen', qty: 3 });
    fixture.detectChanges();
    expect(text(fixture)).toContain('pen x3');
  });

  it('starts again from the bound value when the block is recreated', () => {
    @Component({
      template: `@if (dialogOpen()) {
        <form *ngSignal="'' as comment">
          <button type="button" (click)="comment.set('draft')"></button>[{{ comment() }}]
        </form>
      }`,
      imports: [NgSignalDirective],
    })
    class TestComponent {
      dialogOpen = signal(true);
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    click(fixture, 'button');
    expect(text(fixture)).toBe('[draft]');
    fixture.componentInstance.dialogOpen.set(false);
    fixture.detectChanges();
    fixture.componentInstance.dialogOpen.set(true);
    fixture.detectChanges();
    expect(text(fixture)).toBe('[]');
  });

  describe('types', () => {
    it('renders the template with a writable signal of the bound type', () => {
      expectTypeOf<NgSignalContext<number>['$implicit']>().toEqualTypeOf<WritableSignal<number>>();
      expectTypeOf<NgSignalContext<number>['ngSignal']>().toEqualTypeOf<WritableSignal<number>>();

      const context: unknown = {};
      const directive = null as unknown as NgSignalDirective<string>;
      if (NgSignalDirective.ngTemplateContextGuard(directive, context)) {
        expectTypeOf(context.$implicit).toEqualTypeOf<WritableSignal<string>>();
      }
    });

    it('widens a literal, so a `false` start can be set to `true`', () => {
      // Checked by strictTemplates when the spec compiles: with T inferred as `false`
      // the `set(true)` binding would be a type error.
      @Component({
        template: `<ng-container *ngSignal="false as open"
          ><button (click)="open.set(true)"></button>{{ open() }}</ng-container
        >`,
        imports: [NgSignalDirective],
      })
      class TestComponent {}

      const fixture = TestBed.createComponent(TestComponent);
      fixture.detectChanges();
      click(fixture, 'button');
      expect(text(fixture)).toBe('true');
    });
  });
});
