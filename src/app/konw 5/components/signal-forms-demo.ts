import { Component, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormField, email, form, required, schema } from '@angular/forms/signals';

interface ParticipantFormModel {
  name: string;
  email: string;
  acceptedTerms: boolean;
}

@Component({
  selector: 'app-signal-forms-demo',
  imports: [FormField, JsonPipe],
  templateUrl: './signal-forms-demo.html',
})
export class SignalFormsDemo {
  protected readonly participantModel = signal<ParticipantFormModel>({
    name: '',
    email: '',
    acceptedTerms: false,
  });

  protected readonly participantForm = form(
    this.participantModel,
    schema((path) => {
      required(path.name);
      email(path.email);
      required(path.acceptedTerms);
    }),
  );

  protected readonly submitted = signal(false);

  protected onSubmit(event: SubmitEvent): void {
    event.preventDefault();
    this.submitted.set(this.participantForm().valid());
  }

  protected reset(): void {
    this.participantModel.set({ name: '', email: '', acceptedTerms: false });
    this.submitted.set(false);
  }
}
