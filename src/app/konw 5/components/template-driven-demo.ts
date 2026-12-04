import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-template-driven-demo',
  imports: [FormsModule],
  templateUrl: './template-driven-demo.html',
})
export class TemplateDrivenDemo {
  protected readonly message = { name: '', email: '' };
  protected submitted = false;

  protected onSubmit(): void {
    this.submitted = true;
  }
}
