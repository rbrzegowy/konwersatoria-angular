import { HttpErrorResponse } from '@angular/common/http';

export function getHttpErrorMessage(error: unknown): string {
  if (!(error instanceof HttpErrorResponse)) {
    return 'Wystąpił nieoczekiwany błąd podczas przetwarzania odpowiedzi.';
  }

  if (error.status === 0) {
    return 'Nie udało się połączyć z serwerem. Sprawdź sieć lub konfigurację CORS.';
  }

  return `Serwer zwrócił błąd HTTP ${error.status}: ${error.statusText || 'żądanie nie powiodło się'}.`;
}
