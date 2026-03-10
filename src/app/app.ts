import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputTextModule } from 'primeng/inputtext';
import { Router } from '@angular/router';
import { Search } from './shared/services/search';
import { FormsModule } from '@angular/forms';
import { CategoryMenu } from './shared/category-menu/category-menu';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonModule, InputGroupModule, InputTextModule, FormsModule, CategoryMenu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TiendaOnlineUNIR');

  searchTerm: string = '';

  constructor(private search: Search) {}

  onSearch() {
    this.search.setSearchTerm(this.searchTerm);
  }
}
