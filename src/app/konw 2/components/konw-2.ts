import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { konw2TopicRoutes } from '../konw-2.routes';

@Component({
  selector: 'app-konw-2',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './konw-2.html',
})
export class Konw2 {
  protected readonly topicRoutes = konw2TopicRoutes;
}
