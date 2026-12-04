---
title: Organic Maps
description: Dlaczego używam Organic Maps, jak ją ustawić do chodzenia i jazdy na rowerze oraz jak poprawiać mapę, zaczynając od schodów.
---

[Organic Maps](https://organicmaps.app/) to darmowa aplikacja z otwartym kodem do map i nawigacji na Androida i iOS. Działa w pełni offline, nie ma reklam i cię nie śledzi. Mapy pochodzą z OpenStreetMap, więc każda droga, ścieżka i klatka schodów w aplikacji została narysowana przez wolontariusza, który tam był albo odrysował ją ze zdjęcia lotniczego.

Polecam ją każdemu, kto ma dość mapy wymagającej połączenia, konta i stosu uprawnień tylko po to, żeby pokazać drogę do sklepu. A ponieważ dane są z OpenStreetMap, każdy błąd w aplikacji można poprawić u źródła.

## Dlaczego warto

- **Offline od początku.** Pobierasz raz potrzebne regiony i aplikacja działa bez sieci, w górach i za granicą bez roamingu.
- **Bez śledzenia.** Brak reklam, analityki i zbierania danych. Projekt pisze o tym na [stronie GitHub](https://github.com/organicmaps/organicmaps), a kod źródłowy pozwala to sprawdzić.
- **Nawigacja dla samochodu, pieszych i rowerzystów.** Rower ma własne wyznaczanie tras, ze ścieżkami rowerowymi i opcją unikania dróg gruntowych, przepraw promowych i schodów. Szlaki turystyczne i nagrane ślady też są pełnoprawną częścią aplikacji.
- **Ślady i zakładki.** Nagraj ślad, zaimportuj pliki GPX lub KML i udostępnij je.
- **Edycja w aplikacji.** Godziny otwarcia, brakujący sklep czy błędną nazwę poprawisz w samej aplikacji, a zmiana trafia do OpenStreetMap.

## Jak zacząć

1. Zainstaluj ją z [Google Play](https://play.google.com/store/apps/details?id=app.organicmaps), [App Store](https://apps.apple.com/app/organic-maps/id1567437057), [F-Droid](https://f-droid.org/en/packages/app.organicmaps/) albo jako APK z [wydań na GitHubie](https://github.com/organicmaps/organicmaps/releases).
2. Pobierz mapy swojego kraju lub regionu, gdy masz Wi-Fi.
3. Otwórz **Ustawienia nawigacji** i wybierz, czego router ma unikać dla każdego sposobu podróżowania.
4. Zaplanuj trasę albo nagraj ślad na następnym spacerze.

## Co nowego w grudniowym wydaniu

Wydanie na Androida [2026.12.02-5](https://github.com/organicmaps/organicmaps/releases/tag/2026.12.02-5-android) jest najważniejsze dla osób, które chodzą pieszo i jeżdżą na rowerze:

- unikanie schodów w trasach pieszych i rowerowych, a rowerzyści mogą dodatkowo unikać dróg gruntowych,
- trasy piesze oznaczają trudne szlaki, więc możesz je ominąć,
- wybór punktu startu na mapie lub wykresie wysokości i podążanie za zapisanym śladem w dowolnym kierunku,
- lepsze wyszukiwanie adresów w USA i Kanadzie oraz szybsze wyszukiwanie wszędzie,
- lepsze nagrywanie śladów i odzyskiwanie GPS, poprawki Android Auto i płynniejsze animacje mapy,
- dane OpenStreetMap z 2 grudnia.

Opcje unikania mają osobną zakładkę dla każdego sposobu podróżowania: samochód, pieszo i rower.

![Ustawienia nawigacji w Organic Maps: trzy ekrany dla samochodu (unikaj płatnych dróg, dróg gruntowych, przepraw promowych i autostrad), pieszego (unikaj przepraw promowych, schodów i trudnych szlaków) i roweru (unikaj dróg gruntowych, przepraw promowych i schodów)](../../../assets/organic-maps-navigation-settings.png)

## Jak do tego doszło: wydania z 2026 roku

Większość tego, co czyni Organic Maps dobrą dla pieszych i rowerzystów, pojawiła się w tym roku. Daty to miesiące aktualizacji, według [newsów projektu](https://organicmaps.app/news/):

- **Czerwiec.** Trasy komunikacji miejskiej metrem, szybkim tramwajem, autobusem i tramwajem. Trasy alternatywne: oprócz najszybszej aplikacja pokazuje też najkrótszą. Trasy piesze i rowerowe ostrzegają o schodach, bramkach i szlabanach po drodze. Dowolny kolor zakładek i eksperymentalna warstwa zdjęć satelitarnych.
- **Lipiec.** Ostrzeżenia na trasie (opłaty, promy, drogi gruntowe, schody) są pokazywane dla każdej trasy alternatywnej, a obsługa ślepych uliczek oraz punktów startu i celu na drogach z ograniczonym dostępem została poprawiona.
- **Sierpień.** Ukrywanie pojedynczych śladów na mapie, usuwanie, przenoszenie i zmiana koloru wielu zakładek i śladów naraz, panel CarPlay oraz czytelne linki udostępniania. Mapa dostała też czatownie dla ptaków i naturalne łuki skalne.
- **Wrzesień.** Ustawienie optymalizujące kolejność pośrednich punktów trasy, lepsze trasy alternatywne i wody okresowe pokazywane własnym wzorem.
- **Listopad.** Teren 3D, głębokości oceanów i warstwice w metrach lub stopach. Import i wyświetlanie obszarów KML, KMZ i GeoJSON, strzałki kierunku na śladach, przycisk odwracający trasę ze wszystkimi punktami oraz osobne ustawienia unikania dla jazdy samochodem, rowerem i pieszo. Na Androidzie: pełnoekranowe wskazówki komunikacji miejskiej z przystankami wsiadania, przesiadkami i wyjściami, przeprojektowane wyświetlanie ograniczenia prędkości, widżet ekranu głównego do nagrywania śladów i wysokość względem poziomu morza.
- **Grudzień.** Unikanie schodów, opisane wyżej.

Zwróć uwagę na kolejność. W czerwcu aplikacja zaczęła ostrzegać o schodach na trasie pieszej lub rowerowej, a pół roku później potrafi je omijać. Jedno i drugie opiera się na tych samych danych OpenStreetMap.

## Dlaczego sam poprawiam mapę

Nawigacja Google Maps w mojej okolicy ma poważne błędy. W jednym miejscu prowadziła mnie w stronę przepaści, ścieżką, która nie istnieje. Próbowałem to naprawić i zgłosiłem błąd wraz ze zdjęciami jako dokumentacją, a nawigacja i tak dalej tam prowadzi.

W OpenStreetMap jest inaczej: poprawiłem tam drogi i ścieżki osobiście, a poprawka jest na mapie dla wszystkich. Organic Maps nie prowadzi mnie w przepaść, bo korzysta z tych poprawionych danych. Z mapą, do której można tylko wysyłać zgłoszenia, tak się nie da.

Ta sama trasa w obu aplikacjach. Po lewej Google Maps, po prawej Organic Maps.

![Dwa ekrany nawigacji dla tego samego startu i celu: Google Maps po lewej i Organic Maps po prawej](../../../assets/organic-maps-vs-google-maps.png)

## Schody są tak dobre, jak dane

Organic Maps nie wie, gdzie są schody. Wie tyle, ile mówi OpenStreetMap, a schody są tam tylko wtedy, gdy ktoś je zmapował jako linię z tagiem [`highway=steps`](https://wiki.openstreetmap.org/wiki/Tag:highway=steps). Tam, gdzie nikt tego nie zrobił, router chętnie poprowadzi cię po schodach, a „unikaj schodów” nic nie pomoże.

Tak to działa, gdy schody są na mapie. Trasa piesza między tymi samymi punktami: po lewej ze schodami (7 min, 490 m), po prawej z włączonym **Unikaj schodów** (10 min, 750 m). Router prowadzi dłuższą drogą dookoła.

![Dwie trasy piesze w Organic Maps między tymi samymi punktami: krótsza po schodach po lewej i dłuższa, omijająca je, po prawej](../../../assets/organic-maps-avoid-stairs.png)

Przyznaję, że od dawna nie dokładałem schodów do mapy. Teraz mam ku temu powód: to ustawienie ma sens tylko wtedy, gdy schody są na mapie.

### Jak mapować schody

1. Wybierz miejsce, które dobrze znasz, na przykład codzienną trasę.
2. Sprawdź, czy schody, z których korzystasz, są na mapie. Jeśli nie, narysuj linię wzdłuż nich i dodaj tag `highway=steps`.
3. Dodaj to, co widzisz:
   - `step_count=*`: liczba stopni,
   - `handrail=yes` lub `no`: czy jest poręcz,
   - `ramp=yes`: obok schodów jest rampa,
   - `incline=up` lub `down`: kierunek linii względem nachylenia, jeśli go znasz.
4. Zapisz zmiany z krótkim komentarzem. Twoja edycja pojawi się w Organic Maps wraz z następną aktualizacją map.

Proste punkty łatwo poprawić w edytorze Organic Maps, ale linie wygodniej rysować w [edytorze iD](https://www.openstreetmap.org/edit) w przeglądarce. [Strona wiki OSM](https://wiki.openstreetmap.org/wiki/Tag:highway=steps) opisuje wszystkie opcjonalne tagi, a na stronie z [linkami](/pl/links) są pozostałe edytory, których używam.

Im więcej osób używa mapy, tym więcej błędów znajduje, a im więcej osób je poprawia, tym lepsza mapa dla wszystkich, także dla następnej osoby, która zaznaczy „Unikaj schodów”.

## Łatwiejszy sposób na ulepszanie mapy: StreetComplete

Organic Maps służy do korzystania z mapy i poprawiania pojedynczych błędów. Do systematycznego ulepszania danych lepiej nadaje się [StreetComplete](https://streetcomplete.app/). To darmowa aplikacja dla ankieterów terenowych na Androida, a od wersji 64.0 także na iOS. Znajduje brakujące dane w okolicy i pokazuje je na mapie jako zadania. Idziesz na miejsce, odpowiadasz na proste pytanie, na przykład czy ulica jest oświetlona, a odpowiedź trafia do OpenStreetMap na Twoje konto, bez potrzeby używania innego edytora. Aplikacja jest dla początkujących, więc nie musisz znać żadnych tagów.

Nakładki pozwalają też przeglądać całe warstwy, takie jak nawierzchnie, chodniki i drogi rowerowe, a na nich opiera się wyznaczanie tras pieszych i rowerowych. Jest nawet zadanie o schodach, które pyta, w którą stronę się wznoszą. Aplikacja nie rysuje nowych linii, więc brakujące schody to nadal zadanie dla edytora iD, ale gdy schody są już na mapie, codzienny spacer ze StreetComplete uzupełnia szczegóły dookoła nich. Wersja dla ekspertów, [SCEE](https://github.com/Helium314/SCEE), jest na stronie z [linkami](/pl/links) razem z innymi edytorami.

Po lewej zadania wokół mnie na mapie. Po prawej jedno z nich: w którą stronę wznoszą się te schody?

![StreetComplete: mapa pełna znaczników zadań po lewej i zadanie o schodach z pytaniem, w którą stronę wznoszą się schody, po prawej](../../../assets/streetcomplete-stairs-quest.png)
