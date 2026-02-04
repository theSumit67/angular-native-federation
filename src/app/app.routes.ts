import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: 'customer',
    loadComponent: () =>
      loadRemoteModule('customer', './Component').then((m) => m.AppComponent),
  },
];
