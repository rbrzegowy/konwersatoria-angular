## Projekt
Pokazowy projekt, sandbox do prezentacji treści i tłumaczenia Angulara na konwersatoriach Frameworki frontendowe. 
Każde konwersatoria to 2h prezentacji, pokazu kodu, livecoding, następnie 2h ćwiczeń dla studentów.

## Angular
Do kodowania stosuj najnowsze praktyki, reguły znajdziesz w [Angular rules](./Angular%20rules.md)

## Stylowanie
Użyj Tailwind, jest zapięty do projektu

## Semantyka kodu
Komentarze - po polsku
Nazwy zmiennych/klas etc - angielskie

## Struktura folderu
Jedne konwersatoria to pojedynczy katalog "konw X"
Wewnątrz katalogu w osobnych katalogach - modele, komponenty, pipes, dyrektywy, serwisy, helpersy. 
Rzeczy wspólne wynosimy wyżej ponad "konw X" (ale również idą w podkatalogi)

## Routing konwersatoriów

- Każdą główną sekcję konwersatorium, w tym ćwiczenia, udostępniaj jako osobną, leniwie ładowaną trasę potomną.
- Na samej górze głównego komponentu konwersatorium umieść menu sekcji z `RouterLink`. Oznacz aktywną pozycję za pomocą `RouterLinkActive` i `ariaCurrentWhenActive="page"`.
- Pod menu renderuj wybraną sekcję przez `<router-outlet />`. Adres konwersatorium bez podanej sekcji przekieruj do pierwszego tematu.
