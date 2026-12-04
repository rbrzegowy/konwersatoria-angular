import { Component } from '@angular/core';
import { AngularStylesChild } from './angular-styles-child';
import { InlineStylesDemo } from './inline-styles-demo';

@Component({
  selector: 'app-konw-9-angular-styles',
  imports: [AngularStylesChild, InlineStylesDemo],
  templateUrl: './angular-styles-demo.html',
  styleUrl: './angular-styles-demo.css',
})
export class AngularStylesDemo {}
