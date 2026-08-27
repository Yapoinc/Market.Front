import { Routes } from '@angular/router';
import { HomeComponent } from './Pages/home/home.component';

import { StoreBrand } from './Pages/store-brand/store-brand';
import { authGuard } from './core/guard/auth-guard';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    {
        path: 'brands', 
        component: StoreBrand,
        canActivate: [authGuard]
    },
];
