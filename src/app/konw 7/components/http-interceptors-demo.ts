import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { POSTS_API_URL } from '../helpers/http-api';
import { getHttpErrorMessage } from '../helpers/http-error-message';
import { Post } from '../models/post';

@Component({
  selector: 'app-http-interceptors-demo',
  templateUrl: './http-interceptors-demo.html',
})
export class HttpInterceptorsDemo {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly post = signal<Post | null>(null);
  protected readonly errorMessage = signal('');
  protected readonly isLoading = signal(false);

  protected sendRequest(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.http
      .get<Post>(`${POSTS_API_URL}/1`)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isLoading.set(false)),
      )
      .subscribe({
        next: (post) => this.post.set(post),
        error: (error: unknown) => this.errorMessage.set(getHttpErrorMessage(error)),
      });
  }
}
