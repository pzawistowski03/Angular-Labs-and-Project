import { Injectable, signal } from '@angular/core';
import { Post } from './post.service';

@Injectable({
  providedIn: 'root',
})
export class PaginationService {
  private itemsPerPage = 3;
  private activePage = signal<number>(1);
  updateCurrentPage(page: number): void {
    this.activePage.set(page);
  }
  getCurrentPage(): number {
    return this.activePage();
  }
  sliceItems<Post>(page: number, data: Post[]): Post[] {
    const offset = (page - 1) * this.itemsPerPage;
    return data.slice(offset, offset + this.itemsPerPage);
  }
  calculateTotalPages<Post>(data: Post[]): number {
    return Math.ceil(data.length / this.itemsPerPage);
  }
}
