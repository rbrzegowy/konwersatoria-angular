import { Service, signal } from '@angular/core';

@Service()
export class SharedMessageService {
  private readonly _messages = signal<string[]>(['Serwis udostępnia wspólny stan.']);
  readonly messages = this._messages.asReadonly();

  addMessage(): void {
    this._messages.update((messages) => [...messages, `Wiadomość ${messages.length + 1}`]);
  }
}
