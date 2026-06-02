import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Carrito } from './compartidos/carrito/carrito';
import { Oferta } from './paginas/oferta/oferta';
import { Registro } from './auth/registro/registro';
import { Favorito } from './compartidos/favorito/favorito';
import { Productos } from './paginas/productos/productos';
import { Iniciodesecion } from './auth/iniciodesecion/iniciodesecion';
import { Contacto } from './paginas/contacto/contacto';

export const routes: Routes = [
{path:'',redirectTo: 'inicio',pathMatch:'full'},
 { path: 'inicio', component: Inicio },
 { path: 'carrito', component: Carrito },
 { path: 'ofertas', component: Oferta },
 { path: 'registro', component: Registro },
 { path: 'favorito', component: Favorito },
 { path: 'contacto', component: Contacto},
 { path: 'productos', component: Productos },
 { path: 'iniciodesecion', component: Iniciodesecion},


{ path: '**',redirectTo: 'inicio'},
];
