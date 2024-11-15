import { Component } from '@angular/core';
import { Post, PostService } from '../services/post.service';


@Component({
  selector: 'app-post-form-component',
  standalone: true,
  imports: [],
  templateUrl: './post-form-component.component.html',
  styleUrl: './post-form-component.component.scss'
})
export class PostFormComponentComponent {
  constructor(private postService: PostService) {}
}
