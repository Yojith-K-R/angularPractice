import { Routes } from '@angular/router';
import { MasterComponent } from './components/master/master.component';
import { ClientComponent } from './components/client/client.component';
import { UserComponent } from './components/user/user.component';

export const routes: Routes = [
    {
        path:"",
        component:MasterComponent
    },
    {
        path:"master",
        component:MasterComponent
    },

    {
        path:'client',
        component:ClientComponent
    },
    {
        path:'user',
        component:UserComponent
    }
];
