import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FormButtonComponent } from '../../../shared/components/form-button/form-button.component';

interface PostForm {
  readonly title: FormControl<string | null>;
  readonly content: FormControl<string | null>;
  readonly microphoneRequired: FormControl<boolean | null>;
  readonly minimumAge: FormControl<number | null>;
  readonly games: FormArray<FormGroup<GameForm>>;
}

interface GameForm {
  name: FormControl<string | null>;
}

@Component({
  selector: 'app-add-post',
  imports: [NgClass, ReactiveFormsModule, FormButtonComponent],
  templateUrl: './add-post.component.html',
  styleUrl: './add-post.component.scss',
})
export class AddPostComponent {
  protected postForm: FormGroup<PostForm> = new FormGroup<PostForm>({
    title: new FormControl('', {
      validators: [
        Validators.required,
        Validators.min(2),
        Validators.maxLength(50),
      ],
    }),
    content: new FormControl('', {
      validators: [Validators.required],
    }),
    microphoneRequired: new FormControl(null, {
      validators: [Validators.required],
    }),
    minimumAge: new FormControl(null, {
      validators: [
        Validators.required,
        Validators.min(12),
        Validators.max(100),
      ],
    }),
    games: new FormArray<FormGroup<GameForm>>([], {
      validators: [Validators.required],
    }),
  });

  protected isFieldInvalid(fieldName: string): boolean {
    const field = this.postForm.get(fieldName);

    return !!field && field.touched && field.invalid && field.dirty;
  }

  protected onSubmit(): void {
    console.log('elo');
  }
}
