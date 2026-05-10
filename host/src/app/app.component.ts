import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { LayoutComponent } from './layout.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, LayoutComponent],
  template: `
    <app-layout>
      <h1>Host App</h1>
      <nav>
        <a routerLink="/">Home</a> |
        <a routerLink="/remote">Load Remote</a>
      </nav>
      <hr />
      <router-outlet />
    </app-layout>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
