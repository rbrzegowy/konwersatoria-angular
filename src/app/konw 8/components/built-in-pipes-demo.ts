import {
  AsyncPipe,
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  I18nPluralPipe,
  I18nSelectPipe,
  JsonPipe,
  KeyValuePipe,
  LowerCasePipe,
  PercentPipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component, signal } from '@angular/core';
import { map, Observable, timer } from 'rxjs';

type RegistrationStatus = 'confirmed' | 'waitlist';

@Component({
  selector: 'app-konw-8-built-in-pipes',
  imports: [
    AsyncPipe,
    CurrencyPipe,
    DatePipe,
    DecimalPipe,
    I18nPluralPipe,
    I18nSelectPipe,
    JsonPipe,
    KeyValuePipe,
    LowerCasePipe,
    PercentPipe,
    SlicePipe,
    TitleCasePipe,
    UpperCasePipe,
  ],
  templateUrl: './built-in-pipes-demo.html',
})
export class BuiltInPipesDemo {
  protected readonly locale = signal('pl-PL');
  protected readonly workshopDate = new Date('2027-01-14T17:30:00Z');

  protected readonly applicationCounts = [0, 1, 2, 5];
  protected readonly applicationMessages = {
    '=0': 'Brak zgłoszeń',
    one: '# zgłoszenie',
    few: '# zgłoszenia',
    many: '# zgłoszeń',
    other: '# zgłoszenia',
  };

  protected readonly seatsByRoom = { 'Sala 214': 3, 'Sala 312': 0 };
  protected readonly workshops = ['Sygnały', 'Routing', 'Komponenty'];

  protected statusRequest: Observable<RegistrationStatus> | null = null;
  protected readonly statusMessages = {
    confirmed: 'Masz miejsce na warsztacie.',
    waitlist: 'Zgłoszenie trafiło na listę rezerwową.',
    other: 'Zgłoszenie jest w trakcie weryfikacji.',
  };

  protected loadStatus(status: RegistrationStatus): void {
    this.statusRequest = timer(800).pipe(map(() => status));
  }
}
