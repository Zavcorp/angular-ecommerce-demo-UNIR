import { Component } from '@angular/core';
import { Search } from '../services/search';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-category-menu',
  imports: [ MenubarModule],
  templateUrl: './category-menu.html',
  styleUrl: './category-menu.css',
})
export class CategoryMenu {
  items: MenuItem[] = [];

  constructor(private search: Search) {}

   ngOnInit() {
    this.items = [
      { label: 'Todos', icon: 'pi pi-list', command: () => this.selectCategory('') },
      { label: 'Electrónica', icon: 'pi pi-desktop', command: () => this.selectCategory("Electrónica") },
      { label: 'Accesorios', icon: 'pi pi-headphones', command: () => this.selectCategory('Accesorios') },
      { label: 'Ofertas', icon: 'pi pi-tags', command: () => this.selectCategory('ofertas') },
      { label: 'Música', icon: 'pi pi-play', command: () => this.selectCategory('Musica') },
      { label: 'Juegos', icon: 'pi pi-twitch', command: () => this.selectCategory('Juegos') },
      { label: 'Libros', icon: 'pi pi-book', command: () => this.selectCategory('Libros') },
      { label: 'Celulares', icon: 'pi pi-phone', command: () => this.selectCategory('Celulares') }
    ];
  }

  selectCategory(category: string) {
    this.search.setSearchTerm(category.toLowerCase());
  }

}
