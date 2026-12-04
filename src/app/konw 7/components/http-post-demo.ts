import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { POSTS_API_URL } from '../helpers/http-api';
import { getHttpErrorMessage } from '../helpers/http-error-message';
import { NewPost, Post } from '../models/post';

@Component({
  selector: 'app-http-post-demo',
  templateUrl: './http-post-demo.html',
})
export class HttpPostDemo {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly createdPost = signal<Post | null>(null);
  protected readonly isSaving = signal(false);
  protected readonly errorMessage = signal('');

  protected createPost(): void {
    const body: NewPost = {
      userId: 1,
      title: 'Notatka z konwersatorium',
      body: 'Przykładowa treść wysłana metodą POST.',
    };

    this.isSaving.set(true);
    this.errorMessage.set('');
    this.createdPost.set(null);

    this.http
      .post<Post>(POSTS_API_URL, body)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isSaving.set(false)),
      )
      .subscribe({
        next: (post) => this.createdPost.set(post),
        error: (error: unknown) => this.errorMessage.set(getHttpErrorMessage(error)),
      });
  }
}
