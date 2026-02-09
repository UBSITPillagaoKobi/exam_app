
import { Routes } from '@angular/router';
import { HomeComponent } from './copms/home/home.component';
import { ProfileComponent } from './copms/profile/profile.component';
import { RegistrationComponent } from './copms/registration/registration.component';

export const routes: Routes = [

    {
        path: 'home',
        component : HomeComponent
    },

    {
        path: 'profile',
        component : ProfileComponent
    },

    {
        path: 'registration',
        component : RegistrationComponent
    },
];

