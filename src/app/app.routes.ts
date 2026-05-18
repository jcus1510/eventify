import { Routes } from '@angular/router';
import { Home } from './shared/presentation/views/home/home';

const about = () => import('./shared/presentation/views/about/about').then((m) => m.About);
const pageNotFound = () =>
  import('./shared/presentation/views/page-not-found/page-not-found').then((m) => m.PageNotFound);
const registrationRoutes = () =>
  import('./registration/presentation/registration.routes').then((m) => m.registrationRoutes);
/*
// Uncomment when IAM is implemented
const iamRoutes = () => import('./iam/presentation/iam.routes').then(m => m.iamRoutes);
*/
const baseTitle = 'ACME Registration Center';

/**
 * Root route configuration that composes bounded-context routes.
 */
/*
// IAM-enabled Routes version to replace when IAM is implemented
export const routes: Routes = [
 { path: 'home',     component:      Home,                         title: `${baseTitle} - Home`, canActivate: [iamGuard]  },
 { path: 'about',    loadComponent:  about,                        title: `${baseTitle} - About`  },
 { path: 'registration', loadChildren:  registrationRoutes, canActivate: [iamGuard]},
 { path: 'iam',      loadChildren:   iamRoutes },
 { path: '',         redirectTo:     '/home', pathMatch: 'full'  },
 { path: '**',       loadComponent:  pageNotFound,                 title: `${baseTitle} - Page Not Found`  },
];
*/

// Public Routes version to use until IAM is implemented
export const routes: Routes = [
  { path: 'home', component: Home, title: `${baseTitle} - Home` },
  { path: 'about', loadComponent: about, title: `${baseTitle} - About` },
  { path: 'registration', loadChildren: registrationRoutes },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', loadComponent: pageNotFound, title: `${baseTitle} - Page Not Found` },
];
