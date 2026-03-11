import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  //_id: string,
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'https://backendtiendaonlineunir.onrender.com/api/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProductById(id: string): Observable<Product> {
  return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }
}

