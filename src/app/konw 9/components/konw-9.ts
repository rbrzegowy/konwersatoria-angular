import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { konw9TopicRoutes } from '../konw-9.routes';

@Component({
  selector: 'app-konw-9',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './konw-9.html',
})
export class Konw9 {
  protected readonly topicRoutes = konw9TopicRoutes;
}
