import { Component } from '@angular/core';
import { PostService, Post } from '../services/post.service';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaginationService } from '../services/pagination-service.service';


@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [UpperCasePipe, DatePipe, FormsModule],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss'
})
export class PostListComponent {
  editingPost: string | null = null;

  constructor(
    private postService: PostService,
    private paginationService: PaginationService
  ) {}

  get posts(): Post[] {
    return this.postService.getCurrentPage();
  }

  getCurrentPage(): number {
    return this.paginationService.getCurrentPage();
  }

  getTotalPages(): number {
    return this.paginationService.calculateTotalPages(this.postService.getPosts());
  }

  deletePost(postId: string): void {
    this.postService.deletePost(postId);
  }

  showEditForm(postId: string) {
    if (this.editingPost !== postId) {
      this.editingPost = postId
      return;
    }
    this.editingPost = null
  }

  handleEditPost(postId: string, title: string, content: string) {
    const post = this.posts.find((post) => post.id === postId);
    if (post) {
      this.postService.updatePost(postId, title, content);
      this.editingPost = null;
    }
  }

  previousPage() {
    if (this.getCurrentPage() <= 1) {
      return;
    }
    this.paginationService.updateCurrentPage(this.getCurrentPage() - 1)
  }

  nextPage() {
    if (this.getCurrentPage() >= this.getTotalPages()) {
      return;
    }
    this.paginationService.updateCurrentPage(this.getCurrentPage() + 1)
  }
}
