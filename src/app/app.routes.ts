import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Insertar } from './insertar/insertar';


export const routes: Routes = [

    {
        path:'',
        component:Layout,
        children:[
            {
                path:'',
                loadComponent:()=>
                    import('./home/home').then(m=>m.Home)
            },
            {
                path:'insertar',
                loadComponent:()=>
                    import('./insertar/insertar').then(m=>m.Insertar)
            },
            
        ]
    }

];
