import { Component, OnInit } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  selected: boolean;
}

@Component({
  imports: [],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
  standalone: true,
})
export class Products implements OnInit {
  products: Product[] = [];

  ngOnInit(): void {
    this.products = [
      { id: 1, name: 'Computer', price: 5000, selected: true },
      { id: 2, name: 'Phone', price: 2500, selected: false },
      { id: 3, name: 'Printer', price: 3500, selected: true },
    ];
  }

  deleteProduct(product: Product): void {
    const validation = confirm('Etes vous sure ?');
    if (validation) {
      this.products = this.products.filter((p) => p.id !== product.id);
    }
  }
}
