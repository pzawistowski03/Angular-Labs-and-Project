import { Component } from '@angular/core';
import { CardComponent } from '../../shared/components/card/card.component';
import { PostFormComponent } from '../../shared/components/post-form/post-form.component';
import { DeletePostModalComponent } from './components/delete-post-modal/delete-post-modal.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-edit-post',
  imports: [
    CardComponent,
    PostFormComponent,
    DeletePostModalComponent,
    TranslatePipe,
  ],
  templateUrl: './edit-post.component.html',
  styleUrl: './edit-post.component.scss',
})
export class EditPostComponent {}
