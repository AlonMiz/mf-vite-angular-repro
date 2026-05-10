import { Routes } from '@angular/router';
import { RemotePageComponent } from './remote-page.component';

/** Exported routes — loaded by the host via federation */
export const remoteRoutes: Routes = [
  { path: '', component: RemotePageComponent },
];
