import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CardComponent } from '../../../shared/components/card/card.component';
import { PostFormComponent } from '../../../shared/components/post-form/post-form.component';

@Component({
  selector: 'app-add-post',
  imports: [ReactiveFormsModule, CardComponent, PostFormComponent],
  templateUrl: './add-post.component.html',
  styleUrl: './add-post.component.scss',
})
export class AddPostComponent {}
