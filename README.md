# NgLet

[![npm version](https://img.shields.io/npm/v/ng-let)](https://www.npmjs.com/package/ng-let)
[![npm downloads](https://img.shields.io/npm/dm/ng-let)](https://www.npmjs.com/package/ng-let)
[![Tests](https://github.com/nigrosimone/ng-let/actions/workflows/node.js.yml/badge.svg?branch=main)](https://github.com/nigrosimone/ng-let/actions/workflows/node.js.yml)
[![Angular](https://img.shields.io/npm/dependency-version/ng-let/peer/@angular/core?label=Angular)](https://angular.dev)
[![License](https://img.shields.io/npm/l/ng-let)](./LICENSE)

Angular structural directive for sharing data as local variable into html component template.

## Description

Sometime there is a need to share data into component template as local variable. 
This structural directive create local context of variable that can be used into html template.

See the [stackblitz demo](https://stackblitz.com/github/nigrosimone/ng-let/tree/main/examples/stackblitz), or its [sources](examples/stackblitz).

## Features

✅ Observable support<br>
✅ Async pipe support<br>
✅ NgModel support<br>
✅ Type casting<br>
✅ Renders falsy values<br>
✅ Local writable signal with `*ngSignal`, something `@let` can not do<br>

Unlike `*ngIf`, `*ngLet` never hides its content: `0`, `''`, `false`, `null`, `undefined` and `NaN`
are all bound and rendered, so a template guarded by `*ngLet` shows up exactly once whatever the
expression evaluates to.

Because of that, `*ngLet` does not narrow the type of what you bind to it, and a nullable
expression stays nullable inside the template:

```html
<!-- time is `number | null`: the template renders before the first value arrives -->
<ng-container *ngLet="timer$ | async as time">{{ time?.toFixed(2) }}</ng-container>

<!-- bind a non-nullable expression when you would rather not guard every use -->
<ng-container *ngLet="(timer$ | async) ?? 0 as time">{{ time.toFixed(2) }}</ng-container>
```

## When to use it

Use it when:

- your Angular is older than 18.1, where `@let` does not exist
- the template has to change the value, for example an open/closed row or the selected tab: `*ngSignal` does it, `@let` is read only
- you already have `*ngLet` in your templates: it works in the same way on every Angular from 16

Do not use it when you only read a value and you are on Angular 18.1 or newer: the native `@let` is enough.

## Get Started

Install `ng-let`

```bash
npm i ng-let
```

Usage, eg.:

```ts
import { Component } from '@angular/core';
import { NgLetDirective } from 'ng-let';

@Component({
  selector: 'app-root',
  template: `
  <ng-container *ngLet="(num1 + num2) as total"> <!-- single computation -->
    <div>
      1: {{ total }} <!-- 3 -->
    </div>
    <div>
      2: {{ total }} <!-- 3 -->
    </div>
  </ng-container> 
  `,
  imports: [NgLetDirective]
})
export class AppComponent {
  num1: number = 1;
  num2: number = 2;
}
```

or with the implicit syntax:

```ts
import { Component } from '@angular/core';
import { NgLetDirective } from 'ng-let';

@Component({
  selector: 'app-root',
  template: `
  <ng-container *ngLet="(num1 + num2); let total"> <!-- single computation -->
    <div>
      1: {{ total }} <!-- 3 -->
    </div>
    <div>
      2: {{ total }} <!-- 3 -->
    </div>
  </ng-container> 
  `,
  imports: [NgLetDirective]
})
export class AppComponent {
  num1: number = 1;
  num2: number = 2;
}
```

## Examples

Below there are some examples of use case.

### Example: observable

Example of use with observable, eg.:

```ts
import { Component } from '@angular/core';
import { defer, Observable, timer } from 'rxjs';
import { NgLetDirective } from 'ng-let';

@Component({
  selector: 'app-root',
  template: `
  <ng-container *ngLet="timer$ | async as time"> <!-- single subscription -->
    <div>
      1: {{ time }}
    </div>
    <div>
      2: {{ time }}
    </div>
  </ng-container>
  `,
  imports: [NgLetDirective]
})
export class AppComponent {
  timer$: Observable<number> = defer(() => timer(3000, 1000));
}
```

or with the implicit syntax:

```ts
import { Component } from '@angular/core';
import { defer, Observable, timer } from 'rxjs';
import { NgLetDirective } from 'ng-let';

@Component({
  selector: 'app-root',
  template: `
  <ng-container *ngLet="timer$ | async; let time"> <!-- single subscription -->
    <div>
      1: {{ time }}
    </div>
    <div>
      2: {{ time }}
    </div>
  </ng-container>
  `,
  imports: [NgLetDirective]
})
export class AppComponent {
  timer$: Observable<number> = defer(() => timer(3000, 1000));
}
```

### Example: signal

Example of use with signal, eg.:

```ts
import { Component, signal } from '@angular/core';
import { NgLetDirective } from 'ng-let';

@Component({
  selector: 'app-root',
  template: `
  <ng-container *ngLet="mySignal() as time"> <!-- single computation -->
    <div>
      1: {{ time }}
    </div>
    <div>
      2: {{ time }}
    </div>
  </ng-container>
  `,
  imports: [NgLetDirective]
})
export class AppComponent {
  mySignal = signal(1);

  constructor() {
    setInterval(() => this.mySignal.update(value => value + 1), 1000)
  }
}
```

or with the implicit syntax:

```ts
import { Component, signal } from '@angular/core';
import { NgLetDirective } from 'ng-let';

@Component({
  selector: 'app-root',
  template: `
  <ng-container *ngLet="mySignal(); let time"> <!-- single computation -->
    <div>
      1: {{ time }}
    </div>
    <div>
      2: {{ time }}
    </div>
  </ng-container>
  `,
  imports: [NgLetDirective]
})
export class AppComponent {
  mySignal = signal(1);

  constructor() {
    setInterval(() => this.mySignal.update(value => value + 1), 1000)
  }
}
```

## NgSignal: local writable state

Angular `@let` is read only: you can not write `(click)="open = !open"` in the template.
`*ngSignal` creates a `WritableSignal` that lives in the template block:

- every block has its own signal, so every row of a `@for` has its own state
- it is created with the block and destroyed with it, nothing to clean up
- it starts from the bound value and it is reset when that value changes (like `linkedSignal`)
- it is a real signal, so it works with `@if`, `computed` and `OnPush`

Use it for small UI state that does not belong to the component: open/closed, selected tab,
a draft value. Without it you need a child component or a `Map<id, state>` in the parent.

### Example: expand a row of a list

```ts
import { Component } from '@angular/core';
import { NgSignalDirective } from 'ng-let';

@Component({
  selector: 'app-root',
  template: `
  @for (order of orders; track order.id) {
    <div *ngSignal="false as expanded"> <!-- one signal for every row -->
      <button (click)="expanded.set(!expanded())">{{ order.customer }}</button>
      @if (expanded()) {
        <p>Total: {{ order.total }}</p>
      }
    </div>
  }
  `,
  imports: [NgSignalDirective]
})
export class AppComponent {
  orders = [
    { id: 1, customer: 'Rossi', total: 120 },
    { id: 2, customer: 'Bianchi', total: 80 },
  ];
}
```

### Example: show password

```html
<ng-container *ngSignal="false as visible">
  <input [type]="visible() ? 'text' : 'password'" />
  <button (click)="visible.set(!visible())">{{ visible() ? 'Hide' : 'Show' }}</button>
</ng-container>
```

### Example: tabs

```html
<ng-container *ngSignal="'info'; let tab">
  <button (click)="tab.set('info')">Info</button>
  <button (click)="tab.set('history')">History</button>
  @switch (tab()) {
    @case ('info') { <app-customer-info /> }
    @case ('history') { <app-order-history /> }
  }
</ng-container>
```

### Example: edit a quantity before save

The local value is reset when the server sends a new quantity:

```html
@for (item of cart(); track item.id) {
  <div *ngSignal="item.qty as qty">
    {{ item.name }}
    <button (click)="qty.set(qty() - 1)" [disabled]="qty() <= 1">-</button>
    {{ qty() }}
    <button (click)="qty.set(qty() + 1)">+</button>
    <button (click)="save(item.id, qty())" [disabled]="qty() === item.qty">Save</button>
  </div>
}
```

### `@let` or `*ngSignal`?

| | `@let` | `*ngLet` | `*ngSignal` |
|---|---|---|---|
| Read a value once in the template | yes | yes | |
| Change the value from the template | no | no | yes |
| State for every row of `@for` | no | no | yes |

## Support

This is an open-source project. Star this [repository](https://github.com/nigrosimone/ng-let), if you like it, or even [donate](https://www.paypal.com/paypalme/snwp). Thank you so much! 

## My other libraries

I have published some other Angular libraries, take a look:

 - [NgSimpleState: Simple state management in Angular with only Services and RxJS or Signal](https://www.npmjs.com/package/ng-simple-state)
 - [NgHttpCaching: Cache for HTTP requests in Angular application](https://www.npmjs.com/package/ng-http-caching)
 - [NgGenericPipe: Generic pipe for Angular application for use a component method into component template.](https://www.npmjs.com/package/ng-generic-pipe)
 - [NgForTrackByProperty: Angular global trackBy property directive with strict type checking](https://www.npmjs.com/package/ng-for-track-by-property)
