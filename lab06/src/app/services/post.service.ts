import { Injectable } from '@angular/core';
import { PaginationService } from './pagination-service.service';
export interface Post {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date; 
}

@Injectable({
  providedIn: 'root'
})



export class PostService {
  
  private postsKey = "posts"
  private posts: Post[] = [];
    
  constructor(private paginationService: PaginationService) {
    this.loadPosts()
  }

  getPosts(): Post[] {
    return this.posts
  }

  addPost(title: string, content: string) {
    const post: Post = {
      id: Math.random().toString(36).substring(2, 9) + '-' + Date.now(),
      title,
      content,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    this.posts.push(post)
    this.savePosts()
  }

  updatePost(id: string, title: string, content: string) {
    const post = this.posts.find(p => p.id === id)
    if (post) {
      post.title = title,
      post.content = content
      post.updatedAt = new Date()
      this.savePosts()
    }
  }

  getCurrentPage(): Post[] {
    return this.paginationService.sliceItems(
      this.paginationService.getCurrentPage(),
      this.posts
    );
  }

  deletePost(id: string) {
    this.posts = this.posts.filter(post => post.id !== id);
    this.savePosts();
  }

  private savePosts() {
    localStorage.setItem(this.postsKey, JSON.stringify(this.posts));
  }

  private loadPosts(): void {
    const posts = localStorage.getItem(this.postsKey);
    if (posts) {
      this.posts = JSON.parse(posts)
      .map((post: Post) => ({
        ...post,
        createdAt: new Date(post.createdAt),
        updatedAt: new Date(post.updatedAt),
      }))
      .sort((a: Post, b: Post): number => b.createdAt.getTime() - a.createdAt.getTime()
);
    }
  
  }
}
