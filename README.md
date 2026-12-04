# Konwersatoria Angular

Projekt demonstracyjny do prezentowania Angulara podczas konwersatoriów. Zawiera przykłady, demonstracje kodu i ćwiczenia dla studentów.

## Zawartość

| Trasa | Temat |
| --- | --- |
| `/konw-1` | Angular i komponenty |
| `/konw-2` | Angular Signals |
| `/konw-3` | Komunikacja komponentów i współdzielenie stanu |
| `/konw-4` | Routing |
| `/konw-5` | Formularze |
| `/konw-6` | Spotkanie FAQ |
| `/konw-7` | HTTP i komunikacja z API |
| `/konw-8` | Dyrektywy i pipe’y |
| `/konw-9` | Stylowanie aplikacji w Angularze |
| `/konw-10` | Zakres materiału do testu |


## Wymagania

- Node.js i npm

## Uruchomienie lokalne

Zainstaluj zależności i uruchom serwer deweloperski:

```bash
npm install
npm start
```

Otwórz `http://localhost:4200/`. Aplikacja odświeża się automatycznie po zmianie plików źródłowych.

## Budowanie

```bash
npm run build
```


Testy uruchamiane są przez Angular CLI z runnerem Vitest.

## Struktura projektu

- `src/app/konw N/` zawiera komponenty, przykłady i ćwiczenia danego konwersatorium.
- `src/app/app.routes.ts` definiuje główne trasy konwersatoriów.
- `src/styles.css` zawiera globalne style i konfigurację motywu Tailwind CSS.
