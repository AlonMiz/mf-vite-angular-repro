import { Component, ChangeDetectionStrategy } from '@angular/core';

/**
 * Remote component that uses <ng-content> for content projection.
 *
 * When @angular/core is duplicated (host has its own copy, remote has its own),
 * the ɵɵprojectionDef() and ɵɵprojection() calls in this template use the
 * remote's @angular/core instructionState. But the rendering context (lView)
 * was set by the host's @angular/core. This mismatch causes getLView() to
 * return null in the remote's copy → null[15] → crash.
 */
@Component({
  selector: 'app-remote-page',
  standalone: true,
  template: `
    <div class="remote-wrapper">
      <h3>Remote Module Content</h3>
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RemotePageComponent {}
