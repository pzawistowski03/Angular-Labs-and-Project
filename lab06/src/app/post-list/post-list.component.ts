import { Component } from '@angular/core';
import { PostService, Post } from '../services/post.service';
import { DatePipe, UpperCasePipe } from '@angular/common';


@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [UpperCasePipe, DatePipe],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss'
})
export class PostListComponent {
  posts: Post[];
  constructor(private postService: PostService) {
    this.posts =  postService.getPosts();
  }

  deletePost(postId: string): void {
    this.postService.deletePost(postId);
    this.posts = this.postService.getPosts();
  }

}
