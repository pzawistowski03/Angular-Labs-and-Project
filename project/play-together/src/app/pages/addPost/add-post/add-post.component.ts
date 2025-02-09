import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CardComponent } from '../../../shared/components/card/card.component';
import { PostFormComponent } from '../../../shared/components/post-form/post-form.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-add-post',
  imports: [
    ReactiveFormsModule,
    CardComponent,
    PostFormComponent,
    TranslatePipe,
  ],
  templateUrl: './add-post.component.html',
  styleUrl: './add-post.component.scss',
})
export class AddPostComponent {}
