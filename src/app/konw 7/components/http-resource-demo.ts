import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { POSTS_API_URL } from '../helpers/http-api';
import { getHttpErrorMessage } from '../helpers/http-error-message';
import { Post } from '../models/post';

@Component({
  selector: 'app-http-resource-demo',
  templateUrl: './http-resource-demo.html',
})
export class HttpResourceDemo {
  protected readonly postId = signal(1);
  protected readonly post = httpResource<Post>(() => ({
    url: `${POSTS_API_URL}/${this.postId()}`,
  }));
  protected readonly errorMessage = () => getHttpErrorMessage(this.post.error());

  protected updatePostId(event: Event): void {
    const value = Number((event.target as HTMLSelectElement).value);
    this.postId.set(value);
  }
}
