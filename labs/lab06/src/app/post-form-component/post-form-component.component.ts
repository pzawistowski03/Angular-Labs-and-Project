import { Component } from '@angular/core';
import { Post, PostService } from '../services/post.service';
import { NgForm, FormsModule } from '@angular/forms';


@Component({
  selector: 'app-post-form-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './post-form-component.component.html',
  styleUrl: './post-form-component.component.scss'
})
export class PostFormComponentComponent {
  constructor(private postService: PostService) {}

  onSubmit(form: NgForm): void {
    if (form.valid) {
      this.postService.addPost(form.value.title, form.value.content)
      form.reset()
    }
  }
}
