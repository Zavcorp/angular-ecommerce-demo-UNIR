import { Component } from '@angular/core';
import { PrimeNG } from 'primeng/config';
import { Menubar } from 'primeng/menubar';

@Component({
  selector: 'app-header',
  imports: [Menubar],
  templateUrl: './header.html',
  styleUrl: './header.css',
})

export class Header {


items = [
  { label: 'Productos', icon: 'pi pi-fw pi-list', routerLink: '/products' },
  { label: 'Carrito', icon: 'pi pi-fw pi-shopping-cart', routerLink: '/cart' },
  { label: 'Órdenes', icon: 'pi pi-fw pi-file', routerLink: '/orders' },
  { label: 'Login', icon: 'pi pi-fw pi-user', routerLink: '/login' }
];


}


