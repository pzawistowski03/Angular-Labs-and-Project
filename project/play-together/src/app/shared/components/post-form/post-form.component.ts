import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormButtonComponent } from '../form-button/form-button.component';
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
import * as PostActions from '../../../store/post/post.actions';
import { UserCredentials } from '../../../features/dto/auth.model';
import { selectUser } from '../../../store/auth/auth.selector';
import { Post } from '../../../features/dto/post.model';
import { selectSelectedPost } from '../../../store/post/post.selector';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
interface PostForm {
  readonly title: FormControl<string | null>;
  readonly content: FormControl<string | null>;
  readonly microphoneRequired: FormControl<boolean | null>;
  readonly minimumAge: FormControl<number | null>;
  readonly games: FormArray<FormGroup<GameForm>>;
}

interface GameForm {
  title: FormControl<string | null>;
}

@Component({
  selector: 'app-post-form',
  imports: [NgClass, FormButtonComponent, ReactiveFormsModule, TranslatePipe],
  templateUrl: './post-form.component.html',
  styleUrl: './post-form.component.scss',
})
export class PostFormComponent implements OnInit, OnDestroy {
  private allGames: Game[] = [];
  protected remainGames: Game[] = [];
  private postId: string = '';
  private sub!: Subscription;
  protected user: UserCredentials | null = null;
  protected post: Post | null = null;
  public constructor(
    private store: Store<AppState>,
    private route: ActivatedRoute
  ) {}

  public ngOnInit(): void {
    this.postId = this.route.snapshot.params['postId'] as string;
    this.sub = this.store.select(selectGames).subscribe((res) => {
      this.allGames = res;
      this.remainGames = [
        ...res.filter(
          (game) =>
            !this.postForm.controls.games.value.find(
              (existingGame) => existingGame.title === game.title
            )
        ),
      ];
    });
    this.sub.add(
      this.store.select(selectUser).subscribe((res) => {
        if (res) {
          this.user = res;
        }
      })
    );
    if (this.postId) {
      this.sub.add(
        this.store.select(selectSelectedPost).subscribe((res) => {
          // The selector emits again after every store update, so only patch once data is present
          if (res) {
            this.post = res;
            if (this.user && this.post.ownerUsername === this.user.username) {
              this.postForm.patchValue({
                title: this.post.title,
                content: this.post.content,
                microphoneRequired: this.post.microphoneRequired,
                minimumAge: this.post.minimumAge,
              });
              this.post.games.forEach((game) => {
                if (
                  !this.postForm.value.games?.some(
                    (gaming) => gaming.title == game.title
                  )
                ) {
                  this.addGame(game.title);
                }
              });
            }
          }
        })
      );
    }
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
        Validators.min(14),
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
        return 'validation.title.required';
      }
      if (
        titleControl.errors['minlength'] ||
        titleControl.errors['maxlength']
      ) {
        return `validation.title.length`;
      }
    }

    return null;
  }

  protected get contentError(): string | null {
    const contentControl = this.postForm.controls.content;
    if (contentControl.errors) {
      if (contentControl.errors['required']) {
        return 'validation.content.required';
      }
      if (
        contentControl.errors['minlength'] ||
        contentControl.errors['maxlength']
      ) {
        return 'validation.content.length';
      }
    }

    return null;
  }

  protected get ageError(): string | null {
    const ageControl = this.postForm.controls.minimumAge;
    if (ageControl.errors) {
      if (ageControl.errors['required']) {
        return 'validation.age.required';
      }
      if (ageControl.errors['max']) {
        return `validation.age.max`;
      }
      if (ageControl.errors['min']) {
        return 'validation.age.min';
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
          title: new FormControl<string | null>(game),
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
    if (this.postForm.valid) {
      if (
        this.post &&
        this.user &&
        this.post.ownerUsername == this.user.username
      ) {
        this.store.dispatch(
          PostActions.updatePost({
            post: {
              title: this.postForm.value.title!,
              content: this.postForm.value.content!,
              minimumAge: this.postForm.value.minimumAge!,
              microphoneRequired: this.postForm.value.microphoneRequired!,
              games: this.postForm.value.games as Game[],
            },
            id: this.postId,
          })
        );

        return;
      }
      this.store.dispatch(
        PostActions.createPost({
          post: {
            title: this.postForm.value.title!,
            content: this.postForm.value.content!,
            minimumAge: this.postForm.value.minimumAge!,
            microphoneRequired: this.postForm.value.microphoneRequired!,
            games: this.postForm.value.games as Game[],
          },
        })
      );
    }
  }
}
