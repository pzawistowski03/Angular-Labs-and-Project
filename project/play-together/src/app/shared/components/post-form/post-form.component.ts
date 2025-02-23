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
import { FormFieldComponent } from '../form-field/form-field.component';
import { LIMITS } from '../../validators/limits';
import {
  firstValidationMessage,
  ValidationMessage,
  VALIDATION_MESSAGES,
} from '../../validators/validation-messages';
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
  imports: [
    NgClass,
    FormButtonComponent,
    FormFieldComponent,
    ReactiveFormsModule,
    TranslatePipe,
  ],
  templateUrl: './post-form.component.html',
})
export class PostFormComponent implements OnInit, OnDestroy {
  private allGames: Game[] = [];
  protected remainGames: Game[] = [];
  private postId: string = '';
  private sub!: Subscription;
  protected readonly messages = VALIDATION_MESSAGES;
  protected readonly limits = LIMITS;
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
        Validators.minLength(LIMITS.title.min),
        Validators.maxLength(LIMITS.title.max),
      ],
    }),
    content: new FormControl('', {
      validators: [
        Validators.required,
        Validators.minLength(LIMITS.content.min),
        Validators.maxLength(LIMITS.content.max),
      ],
    }),
    microphoneRequired: new FormControl(false, {
      validators: [Validators.required],
    }),
    minimumAge: new FormControl<number | null>(LIMITS.age.min, {
      validators: [
        Validators.required,
        Validators.min(LIMITS.age.min),
        Validators.max(LIMITS.age.max),
      ],
    }),
    games: new FormArray<FormGroup<GameForm>>([], {
      validators: [Validators.required],
    }),
  });

  protected get contentError(): ValidationMessage | null {
    return firstValidationMessage(
      this.postForm.controls.content,
      VALIDATION_MESSAGES.content
    );
  }

  protected get ageError(): ValidationMessage | null {
    return firstValidationMessage(
      this.postForm.controls.minimumAge,
      VALIDATION_MESSAGES.minimumAge
    );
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
