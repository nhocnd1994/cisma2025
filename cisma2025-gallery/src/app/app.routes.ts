import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'gallery',
    loadComponent: () => import('./pages/gallery/gallery.component').then(m => m.GalleryComponent)
  },
  {
    path: 'location',
    loadComponent: () => import('./pages/location/location.component').then(m => m.LocationComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
