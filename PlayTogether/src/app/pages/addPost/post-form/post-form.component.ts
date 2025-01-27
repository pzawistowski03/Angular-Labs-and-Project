import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormButtonComponent } from '../../../shared/components/form-button/form-button.component';
import {
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgClass } from '@angular/common';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/auth';
import { Subscription } from 'rxjs';
import { Game } from '../../../features/dto/game.model';
import { selectGames } from '../../../store/games/game.selector';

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
  selector: 'app-post-form',
  imports: [NgClass, FormButtonComponent, ReactiveFormsModule],
  templateUrl: './post-form.component.html',
  styleUrl: './post-form.component.scss',
})
export class PostFormComponent implements OnInit, OnDestroy {
  private allGames: Game[] = [];
  protected remainGames: Game[] = [];
  private sub!: Subscription;
  public constructor(private store: Store<AppState>) {}

  public ngOnInit(): void {
    this.sub = this.store.select(selectGames).subscribe((res) => {
      this.allGames = res;
      this.remainGames = [...res];
    });
  }
  public ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  protected postForm: FormGroup<PostForm> = new FormGroup<PostForm>({
    title: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50),
      ],
    }),
    content: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(500),
      ],
    }),
    microphoneRequired: new FormControl(false, {
      validators: [Validators.required],
    }),
    minimumAge: new FormControl(14, {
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

  protected get titleError(): string | null {
    const titleControl = this.postForm.controls.title;
    if (titleControl.errors) {
      if (titleControl.errors['required']) {
        return 'Title is required.';
      }
      if (
        titleControl.errors['minlength'] ||
        titleControl.errors['maxlength']
      ) {
        return `Must have 2 - 50 characters.`;
      }
    }

    return null;
  }

  protected get games(): FormArray<FormGroup<GameForm>> {
    return this.postForm.controls.games as FormArray<FormGroup<GameForm>>;
  }

  protected addGame(game: string): void {
    if (game) {
      this.remainGames = this.remainGames.filter(
        (value) => value.title !== game
      );
      this.postForm.controls.games.push(
        new FormGroup<GameForm>({
          name: new FormControl<string | null>(game),
        })
      );
    }
  }

  protected isFieldInvalid(fieldName: string): boolean {
    const field = this.postForm.get(fieldName);

    return !!field && field.touched && field.invalid && field.dirty;
  }

  protected deleteGame(index: number, game: string): void {
    this.postForm.controls.games.removeAt(index);
    this.remainGames = [
      ...this.remainGames,
      ...this.allGames.filter((value) => value.title === game),
    ];
  }

  protected onSubmit(): void {
    console.log(this.postForm.controls.content.valid);
    console.log(this.postForm.value);
  }
}
