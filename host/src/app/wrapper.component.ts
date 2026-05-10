import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**
 * Simple wrapper that renders child routes.
 * The <ng-content> is intentionally removed from the host to isolate
 * the crash to the remote's component.
 */
@Component({
  selector: 'app-wrapper',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="wrapper">
      <p>Wrapper component (host)</p>
      <router-outlet />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WrapperComponent {}
