import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-content-section',
  imports: [CommonModule, FormsModule],
  templateUrl: './content-section.html',
  styleUrl: './content-section.scss',
})
export class ContentSection {
  searchQuery = '';
  sortOption: 'az' | 'za' = 'az';
  sortModalOpen = false;

  items = [
    {
      pk: 987,
      name: 'Reward Name',
      points: 150,
      display_img_url: '',
      quantity: 14,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 10
    },
    {
      pk: 988,
      name: 'Dairy Farm $20',
      points: 2,
      display_img_url: 'dairy-farm.webp',
      quantity: 0,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 5
    },
    {
      pk: 989,
      name: 'Code + Pin together',
      points: 10,
      display_img_url: 'code-pin.webp',
      quantity: 2,
      valid_until: '2024-12-31T00:00:00',
      low_quantity: 5
    },
    {
      pk: 990,
      name: 'Teddy Bear',
      points: 50,
      display_img_url: 'teddy-bear.webp',
      quantity: 20,
      valid_until: null,
      low_quantity: 5
    },
    {
      pk: 991,
      name: 'Software Testing Course',
      points: 120,
      display_img_url: 'software-testing.webp',
      quantity: 3,
      valid_until: null,
      low_quantity: 5
    }
  ];

  openSort() {
    this.sortModalOpen = true;
  }

  closeSort() {
    this.sortModalOpen = false;
  }

  selectSort(opt: 'az' | 'za') {
    this.sortOption = opt;
  }

  resetSort(ev?: Event) {
    if (ev) { ev.stopPropagation(); }
    this.sortOption = 'az';
  }

  applySort() {
    if (this.sortOption === 'az') {
      this.items.sort((a: any, b: any) => (a.name || '').localeCompare(b.name || ''));
    } else {
      this.items.sort((a: any, b: any) => (b.name || '').localeCompare(a.name || ''));
    }
    this.closeSort();
  }

  trackByPk(_index: number, item: any) {
    return item && item.pk;
  }

  get filteredItems() {
    return this.items.filter(i => {
      return !this.searchQuery || (i.name || '').toLowerCase().includes(this.searchQuery.toLowerCase());
    });
  }
}
