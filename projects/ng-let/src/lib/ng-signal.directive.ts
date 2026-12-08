import {
  Directive,
  Input,
  signal,
  TemplateRef,
  ViewContainerRef,
  WritableSignal,
  inject,
} from '@angular/core';

/**
 * The context `*ngSignal` renders its template with: the same writable signal
 * under both keys, for the `as` and the `let` syntax.
 */
export interface NgSignalContext<T> {
  ngSignal: WritableSignal<T>;
  $implicit: WritableSignal<T>;
}

/**
 * @description
 *
 * The `*ngSignal` directive creates a writable signal local to the template block.
 * Every embedded view gets its own signal, so each row of a `@for` has its own state.
 * The signal starts from the bound value and is reset when that value changes.
 *
 * @usageNotes
 *
 * ```html
 * @for (row of rows; track row.id) {
 *   <div *ngSignal="false as open">
 *     <button (click)="open.set(!open())">toggle</button>
 *     @if (open()) { {{ row.detail }} }
 *   </div>
 * }
 * ```
 *
 * @publicApi
 */
// Built only on `@Input` and `signal()` (both in Angular 16), not on `input()` (17.1) or
// `linkedSignal()` (19): this file ships in the same bundle as `*ngLet`, so anything newer
// would break every consumer on an older Angular, even those that never use `*ngSignal`.
@Directive({ selector: '[ngSignal]', standalone: true })
export class NgSignalDirective<T> {
  private readonly state: WritableSignal<T> = signal(undefined as T);

  constructor() {
    inject(ViewContainerRef).createEmbeddedView(inject(TemplateRef<NgSignalContext<T>>), {
      ngSignal: this.state,
      $implicit: this.state,
    });
  }

  /**
   * The initial value of the signal. When it changes, the signal is reset to it
   * (Angular calls the setter only when the bound value changes, like `linkedSignal`).
   */
  @Input({ required: true })
  set ngSignal(value: T) {
    this.state.set(value);
  }

  /**
   * Tells the template type checker that the template is rendered with `NgSignalContext<T>`.
   *
   * @see https://angular.dev/guide/directives/structural-directives#typing-the-directives-context
   */
  static ngTemplateContextGuard<T>(
    _dir: NgSignalDirective<T>,
    _ctx: unknown,
  ): _ctx is NgSignalContext<T> {
    return true;
  }
}
