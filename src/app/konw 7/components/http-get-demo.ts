import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { POSTS_API_URL } from '../helpers/http-api';
import { getHttpErrorMessage } from '../helpers/http-error-message';
import { Post } from '../models/post';

@Component({
  selector: 'app-http-get-demo',
  templateUrl: './http-get-demo.html',
})
export class HttpGetDemo {
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly posts = signal<Post[]>([]);
  protected readonly isLoading = signal(false);
  protected readonly errorMessage = signal('');

  protected loadPosts(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    const params = new HttpParams().set('userId', 1).set('_limit', 3);
    const headers = new HttpHeaders({ Accept: 'application/json' });

    this.http
      .get<Post[]>(POSTS_API_URL, { params, headers })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isLoading.set(false)),
      )
      .subscribe({
        next: (posts) => this.posts.set(posts),
        error: (error: unknown) => this.errorMessage.set(getHttpErrorMessage(error)),
      });
  }
}
