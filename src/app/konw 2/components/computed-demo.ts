import { Component, computed, signal } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  category: 'książka' | 'akcesorium';
}

@Component({
  selector: 'app-computed-demo',
  templateUrl: './computed-demo.html',
})
export class ComputedDemo {
  private readonly products: Product[] = [
    { id: 1, name: 'Angular od podstaw', price: 89, category: 'książka' },
    { id: 2, name: 'Notes programisty', price: 25, category: 'akcesorium' },
    { id: 3, name: 'TypeScript w praktyce', price: 75, category: 'książka' },
  ];

  protected readonly category = signal<'wszystkie' | Product['category']>('wszystkie');
  protected readonly cart = signal<Record<number, number>>({ 1: 1 });
  protected readonly visibleProducts = computed(() => {
    const selectedCategory = this.category();

    return this.products.filter(
      (product) => selectedCategory === 'wszystkie' || product.category === selectedCategory,
    );
  });
  protected readonly cartItemsCount = computed(() =>
    Object.values(this.cart()).reduce((sum, quantity) => sum + quantity, 0),
  );
  protected readonly cartTotal = computed(() =>
    this.products.reduce((sum, product) => sum + product.price * (this.cart()[product.id] ?? 0), 0),
  );

  protected setCategory(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;

    if (value === 'książka' || value === 'akcesorium' || value === 'wszystkie') {
      this.category.set(value);
    }
  }

  protected addToCart(productId: number): void {
    this.cart.update((cart) => ({
      ...cart,
      [productId]: (cart[productId] ?? 0) + 1,
    }));
  }
}
