import {
  Directive,
  input,
  linkedSignal,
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
@Directive({ selector: '[ngSignal]' })
export class NgSignalDirective<T> {
  /** The initial value of the signal. When it changes, the signal is reset to it. */
  readonly ngSignal = input.required<T>();

  private readonly state = linkedSignal(() => this.ngSignal());

  constructor() {
    inject(ViewContainerRef).createEmbeddedView(inject(TemplateRef<NgSignalContext<T>>), {
      ngSignal: this.state,
      $implicit: this.state,
    });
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
