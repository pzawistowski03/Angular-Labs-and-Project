import { Injectable } from '@angular/core';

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
  private example: Post = {
    id: Math.random().toString(36).substring(2, 9) + '-' + Date.now(),
    title: "ExampleTitle",
    content: "ExampleContent",
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  private posts: Post[] = [this.example]
  constructor() {
    this.loadPosts()
  }

  getPosts(): Post[] {
    return this.posts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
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

  deletePost(id: string) {
    this.posts = this.posts.filter(p => p.id !== id);
    this.savePosts();
  }

  private savePosts() {
    localStorage.setItem(this.postsKey, JSON.stringify(this.posts));
  }

  private loadPosts() {
    const savedPosts = localStorage.getItem(this.postsKey);
    if (savedPosts) {
      this.posts = JSON.parse(savedPosts);
    }
  }
}
