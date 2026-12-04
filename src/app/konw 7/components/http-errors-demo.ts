import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, finalize, of } from 'rxjs';
import { POSTS_API_URL } from '../helpers/http-api';
import { getHttpErrorMessage } from '../helpers/http-error-message';
import { Post } from '../models/post';

@Component({
  selector: 'app-http-errors-demo',
  templateUrl: './http-errors-demo.html',
})
export class HttpErrorsDemo {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly post = signal<Post | null>(null);
  protected readonly errorMessage = signal('');
  protected readonly isLoading = signal(false);

  protected loadPost(shouldFail: boolean): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.post.set(null);

    const url = shouldFail ? `${POSTS_API_URL}/0` : `${POSTS_API_URL}/1`;

    this.http
      .get<Post>(url)
      .pipe(
        catchError((error: unknown) => {
          this.errorMessage.set(getHttpErrorMessage(error));
          return of(null);
        }),
        finalize(() => this.isLoading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((post) => {
        if (post) {
          this.post.set(post);
        }
      });
  }
}
