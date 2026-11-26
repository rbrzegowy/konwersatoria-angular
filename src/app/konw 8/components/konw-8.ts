import { NgLocaleLocalization, NgLocalization, registerLocaleData } from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { Component, LOCALE_ID } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { konw8TopicRoutes } from '../konw-8.routes';

registerLocaleData(localePl);

@Component({
  selector: 'app-konw-8',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  providers: [
    { provide: LOCALE_ID, useValue: 'pl-PL' },
    { provide: NgLocalization, useClass: NgLocaleLocalization },
  ],
  templateUrl: './konw-8.html',
})
export class Konw8 {
  protected readonly topicRoutes = konw8TopicRoutes;
}
