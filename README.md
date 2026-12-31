# CappySeatPlan – plan miejsc w klasie

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappySeatPlan na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappyseatplan/)

**Aplikacja: https://app.cappysoft.pl/CappySeatPlan/**

Narzędzie dla nauczyciela. Wklejasz listę klasy, wybierasz układ ławek, dodajesz reguły, a kapibara rozsadza uczniów. Każde miejsce można potem zmienić ręcznie.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Aplikacja działa po polsku i po angielsku.

## Co jest w środku

- **Sala:** pięć gotowych układów (rzędy, podkowa, wyspy, pracownia, pojedyncze ławki) i edytor: przesuwanie, obracanie, ławki 1–4-osobowe, okna, drzwi, biurko.
- **Klasa:** wklejanie z arkusza, plik CSV (także z polskiego Excela) albo ręczne wpisywanie.
- **Reguły:** nie razem, razem, miejsce w sali. Każda „zawsze” albo „jeśli się da”. Sprzeczne reguły aplikacja pokazuje przed losowaniem.
- **Rotacja:** nowy plan unika sąsiadów z ostatnich zapisanych planów.
- **Sprawdzian:** litery A i B na zmianę, a osoby z reguły „nie razem” jak najdalej od siebie.
- **Historia:** porównanie dwóch planów i tabela „kto z kim już siedział”.
- **Rzutnik i wydruk:** osobne kartki dla nauczyciela, klasy i zastępstwa, obraz PNG, lista CSV.

Uczniowie nie widzą reguł: nie ma ich na rzutniku ani na żadnym wydruku.

Klawiatura: Enter – wybierz lub zamień miejsce, L – zablokuj, Ctrl+Z – cofnij. W edytorze sali: strzałki, R – obróć, Ctrl+D – powiel, Delete – usuń.

## Dane uczniów

Listy, reguły i plany zostają w przeglądarce na tym komputerze. Nic nie jest wysyłane. Na inny komputer dane przenosi się plikiem, który można zabezpieczyć hasłem (AES-GCM). „Sesja tymczasowa” nie zostawia niczego po zamknięciu karty.

Lista klasy (format `KapiRoster`) jest wspólna dla narzędzi Kapi otwieranych pod tym samym adresem.

## Testy

    node tools/test.js
    node tools/przegladarka.js

Drugi wymaga Chrome. `node tools/ogladanie.js` zapisuje zrzuty ekranów w `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappySeatPlan/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
