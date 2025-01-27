import { Component } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { PostFormComponent } from '../../shared/components/post-form/post-form.component';

@Component({
  selector: 'app-edit-post',
  imports: [CardComponent, PostFormComponent],
  templateUrl: './edit-post.component.html',
  styleUrl: './edit-post.component.scss',
})
export class EditPostComponent {}
