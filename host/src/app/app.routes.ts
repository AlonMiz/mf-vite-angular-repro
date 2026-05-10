import { Routes } from '@angular/router';
import { WrapperComponent } from './wrapper.component';

export const appRoutes: Routes = [
  {
    path: '',
    component: WrapperComponent,
    children: [
      {
        path: 'remote',
        loadChildren: () =>
          // @ts-expect-error — federation virtual module
          import('remote_app/routes').then((m) => m.remoteRoutes),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
