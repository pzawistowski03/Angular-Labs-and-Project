import { Component } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { PostFormComponent } from '../../shared/components/post-form/post-form.component';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-edit-post',
  imports: [CardComponent, PostFormComponent, ConfirmModalComponent],
  templateUrl: './edit-post.component.html',
  styleUrl: './edit-post.component.scss',
})
export class EditPostComponent {}
