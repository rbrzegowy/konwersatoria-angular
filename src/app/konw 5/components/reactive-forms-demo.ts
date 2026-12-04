import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms-demo',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-forms-demo.html',
})
export class ReactiveFormsDemo {
  private readonly formBuilder = inject(NonNullableFormBuilder);

  protected readonly contactForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
  });

  protected readonly submittedValue = this.formBuilder.control('');

  protected onSubmit(): void {
    if (this.contactForm.valid) {
      this.submittedValue.setValue(JSON.stringify(this.contactForm.getRawValue()));
      return;
    }

    this.contactForm.markAllAsTouched();
  }
}
