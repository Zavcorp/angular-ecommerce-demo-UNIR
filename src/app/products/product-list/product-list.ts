import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { BadgeModule } from 'primeng/badge';
import { TagModule } from 'primeng/tag';
import { Search } from '../../shared/services/search';
import { Product, ProductService } from '../../shared/services/product';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [ CommonModule, TableModule, CardModule, ButtonModule, BadgeModule, TagModule, ProgressSpinnerModule, RouterLink ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {

  products: Product[]= [];
  filteredProducts = this.products;
  loading = true; // bandera para el spinner


    // Logica anterior para cargar la data desde un array sencillo
// products = [
//     { name: 'Apple iPhone 14 Pro 512GB Deep Purple Desbloqueado (Reacondicionado) Esim',
//     category: 'Celulares', price: 9932,
//     description: 'Apple iOS14 512 GB',
//     image: 'assets/Celular2.jpg', status:"offer" },
//   { name: 'Laptop ASUS Gamer',
//     category: 'Electrónica', price: 38000,
//     description: 'Laptop potente para gaming',
//     image:'assets/laptop.png',
//     status: "outofstock" },

//   { name: 'Auriculares',
//     category: 'Accesorios', price: 2500,
//     description: 'Sonido envolvente y cómodo',
//     image: 'assets/headphones.jpg', status:"offer" },
//     { name: 'BEYOND VITAMINS Con 4 Magnesios Complex',
//     category: 'Ofertas', price: 397,
//     description: 'Citrato, Glicinato, Gluconato y Óxido de Magnesio | 710 mg Puro por Cápsula | Suplemento Alimenticio Sin Rellenos-180 Cápsulas.',
//     image: 'assets/oferta3.jpg', status:"offer" },
//     { name: 'Monitor',
//     category: 'Electrónica', price: 2300,
//     description: 'Monitor 4K UHD.',
//     image: 'assets/monitor.png', status:"offer" },
//      { name: 'Hábitos Atómicos: Cambios Pequeños, Resultados Extraordinarios',
//     category: 'Libros', price: 158,
//     description: 'Bestseller número 1 del New York Times. Cambios minúsculos. Resultados Extraordinarios.',
//     image: 'assets/Libro1.jpg', status:"bestseller" },
//     { name: 'Zedd - True Colors (Vinyl)',
//     category: 'Musica', price: 749,
//     description: 'Grammy award winning artist, Zedd, is to release eagerly awaited new album, True Colors, on May 19th through Interscope Records ',
//     image: 'assets/Disco2.jpg', status:"offer" },
//     { name: 'Air Wick Repuestos Para Aromatizante De Ambiente Continuo, Aroma Magnolia & Cherry Blossom, 5 Piezas de 20 ml c/u',
//     category: 'Ofertas', price: 218,
//     description: 'Con Air Wick® Magnolia & Cherry Blossom y su fórmula con ingredientes de base natural y aceites esenciales consiente a tu familia y a tus invitados con una fragancia floral',
//     image: 'assets/oferta2.jpg', status:"offer" },
//     { name: 'El Sutil arte de que te importe un caraj*',
//     category: 'Libros', price: 284.57,
//     description: '¡Más de 2 millones de ejemplares vendidos!',
//     image: 'assets/Libro2.jpg', status:"bestseller" },
//     { name: 'Iphone 15 Plus',
//     category: 'Celulares', price: 13000,
//     description: 'Última generación con cámara avanzada',
//     image: 'assets/phone.png', status:"bestseller" },
//      { name: 'Consola PlayStation 5 de 1 TB: ASTRO BOT y Gran Turismo 7, Modelo PS5STA-ASTRO - Standard Edition',
//     category: 'Juegos', price: 10790.28,
//     description: 'Consola PS5 Edición Estandar con 1Tb SSD: diseño compacto, con lector de discos',
//     image: 'assets/VideoJuego1.jpg', status:"offer" },
//      { name: 'Grand Theft Auto V - PlayStation 5 - Standard Edition',
//     category: 'Juegos', price: 537,
//     description: 'Disfruta de la experiencia en GTA Online, un universo dinámico y en constante evolución para hasta 30 jugadores.',
//     image: 'assets/VideoJuego2.jpg', status:"offer" },
//     { name: 'Kit Garnier Express Aclara Rutina anti manchas con Vitamina C',
//     category: 'Ofertas', price: 299,
//     description: 'KIT COMPLETO ANTI MANCHAS CON VITAMINA C.',
//     image: 'assets/oferta1.jpg', status:"offer" },
//      { name: 'Gold - Greatest Hits[2 LP]',
//     category: 'Musica', price: 793,
//     description: 'ABBA - Greatest Hits ',
//     image: 'assets/Disco1.jpg', status:"offer" },
//     { name: 'Taygeer Mochila de Viaje 10 kg Avion 35L Grande Impermeable para Hombre y Mujer',
//     category: 'Accesorios', price: 599,
//     description: 'Compartimento Laptop 15.6 pulgadas, Puerto USB Integrado, Maleta Mano Funcional, Práctica Equipaje Cabinas, Negro',
//     image: 'assets/Mochila.jpg', status:"bestseller" },

// ];
  // ngOnInit() {
  //    this.search.searchTerm$.subscribe(term => {
  //     this.filterProducts(term);
  //     this.cd.markForCheck();
  //   });
  // }



  constructor(private search: Search, private cd: ChangeDetectorRef, private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
      this.filteredProducts = [...this.products];
      this.loading = false; //Ocultar spinner cuando los datos se han cargado
    });

    this.search.searchTerm$.subscribe(term => {
      this.filterProducts(term);
    });
  }

  filterProducts(term: string) {
    const t = term.toLowerCase().trim();
    if (t) {
      this.filteredProducts = this.products.filter(p =>
        p.name.toLowerCase().includes(t) ||
        p.category.toLowerCase().includes(t) ||
        p.description.toLowerCase().includes(t)
      );
    } else {
      this.filteredProducts = [...this.products];
    }
  }




}
