import { Component, ChangeDetectionStrategy } from '@angular/core';

/**
 * Layout component that uses <ng-content> for content projection.
 * This is the component that triggers ɵɵprojectionDef() + ɵɵprojection().
 *
 * In a large app, when @angular/core is loaded through the async
 * __loadShare__ wrapper, the ɵɵprojection() call may fail because
 * getLView() returns null — the synchronous rendering context is
 * broken by the async module boundary.
 */
@Component({
  selector: 'app-layout',
  standalone: true,
  template: `
    <div class="layout">
      <header>Layout Header</header>
      <main>
        <ng-content />
      </main>
      <footer>Layout Footer</footer>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent {}
