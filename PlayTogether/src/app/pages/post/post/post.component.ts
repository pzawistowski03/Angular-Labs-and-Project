import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { AppState } from '../../../store/auth';
import { Observable } from 'rxjs';
import { Post } from '../../../features/dto/post.model';
import { selectSelectedPost } from '../../../store/post/post.selector';
import { AsyncPipe, DatePipe } from '@angular/common';
import { CardComponent } from '../../../shared/components/card/card.component';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { ionMic, ionMicOff } from '@ng-icons/ionicons';

@Component({
  selector: 'app-post',
  imports: [AsyncPipe, CardComponent, DatePipe, NgIcon],
  templateUrl: './post.component.html',
  styleUrl: './post.component.scss',
  viewProviders: [provideIcons({ ionMic, ionMicOff })],
})
export class PostComponent implements OnInit {
  protected post$!: Observable<Post | null>;
  public postId!: string;
  public constructor(private store: Store<AppState>) {}

  public ngOnInit(): void {
    this.post$ = this.store.select(selectSelectedPost);
  }
}
