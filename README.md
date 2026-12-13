# Viagem – Katastrální mapa

## O projektu

Cílem tohoto projektu bylo vytvořit jednoduchou webovou aplikaci pro zobrazení parcel v okrese Jičín.

Vybral jsem čtyři katastrální území:

- Jičín
- Holín
- Robousy
- Valdice

Při vývoji aplikace bylo načteno celkem 17 577 parcel.

Po kliknutí na konkrétní parcelu se zobrazí její číslo, katastrální území, výměra a druh pozemku.

Pro lepší orientaci na mapě jsem jednotlivá katastrální území barevně odlišil a zvýraznil hranice jednotlivých parcel.

## Použité technologie

- PHP 8.5.13
- HTML, CSS, JavaScript
- Leaflet.js 1.9.4
- OpenStreetMap
- ČÚZK – RÚIAN
- GeoJSON

## Spuštění aplikace

### 1. Stažení a umístění souborů

Pro spuštění aplikace je potřeba stáhnout PHP z oficiálního webu:

https://windows.php.net/download/

Při vývoji jsem používal PHP 8.5.13, x64 Non Thread Safe.

Pro jednoduché spuštění doporučuji následující umístění souborů:

- Projekt rozbalit do složky `F:/viagem`.
- Stažený ZIP archiv PHP rozbalit do složky `F:/php`.

Soubory je samozřejmě možné uložit i na jiný disk nebo do jiné složky. V takovém případě je potřeba upravit cesty v příkazech níže.

### 2. Spuštění lokálního serveru

Otevřete složku projektu ve Visual Studio Code a následně otevřete terminál Git Bash.

Přejděte do složky projektu pomocí příkazu:

```
cd /f/viagem
```

Poté spusťte lokální server:

```
/f/php/php-8.5.13-nts-Win32-vs17-x64/php.exe -d extension_dir="F:/php/php-8.5.13-nts-Win32-vs17-x64/ext" -d extension=curl -S localhost:8000
```

### 3. Spuštění z jiného umístění

Pokud máte například projekt uložený ve složce `C:/viagem` a PHP rozbalené přímo ve složce `C:/php`, příkazy budou vypadat následovně:

```
cd /c/viagem
```

```
/c/php/php.exe -d extension_dir="C:/php/ext" -d extension=curl -S localhost:8000
```

Pro orientaci ve složkách můžete v terminálu použít následující příkazy:

- `pwd` – zobrazí cestu k aktuální složce.
- `ls` – zobrazí obsah aktuální složky.
- `cd` – umožňuje přejít do jiné složky.

### 4. Otevření aplikace

Po úspěšném spuštění serveru otevřete v prohlížeči:

http://localhost:8000

Počáteční načtení dat trvá přibližně 2 sekundy. Při pomalejším internetovém připojení může načítání trvat déle.

Pro ukončení serveru použijte Ctrl + C v terminálu.

Pro fungování aplikace je potřeba připojení k internetu. Není nutné instalovat databázi nebo PHP framework. 

## Struktura projektu

- `index.php` – hlavní stránka aplikace
- `api.php` – získávání dat z API ČÚZK
- `script.js` – práce s mapou a zobrazení parcel
- `style.css` – vzhled aplikace
- `README.md` – informace o projektu a jeho spuštění

## Zdroj dat

Data získávám přímo z veřejného API ČÚZK – RÚIAN ve formátu GeoJSON.

Použitý endpoint:

https://ags.cuzk.gov.cz/arcgis/rest/services/RUIAN/MapServer/5/query

Jako mapový podklad používám OpenStreetMap.

## Postup a moje rozhodnutí

Chtěl jsem vytvořit co nejjednodušší funkční aplikaci bez zbytečně složitého řešení. Proto jsem použil čisté PHP bez frameworku a databáze.

Pro práci s mapou jsem si vybral Leaflet, protože umožňuje jednoduše zobrazovat mapu a pracovat s daty ve formátu GeoJSON.

Rozhodl jsem se načítat data přímo z API ČÚZK, abych nemusel řešit jejich ukládání a pravidelnou aktualizaci. Nevýhodou tohoto řešení je závislost na dostupnosti externího API.

Kvůli většímu množství parcel jsem použil vykreslování pomocí Canvas. Data se načítají jednou při otevření aplikace, takže při pohybu po mapě nebo změně přiblížení není potřeba znovu posílat požadavky na API ČÚZK.

Pro lepší přehlednost jsem také barevně odlišil jednotlivá katastrální území.

## Co mě překvapilo

Překvapilo mě především množství parcel a geometrických dat už při zobrazení pouhých čtyř katastrálních území.

Během vývoje jsem také narazil na problém s kódováním PHP souboru (UTF-8 BOM), kvůli kterému API nevracelo správnou odpověď. Problém jsem vyřešil změnou kódování souboru na UTF-8 bez BOM.

## Co bych s více časem vylepšil

- Rozšíření mapy na celý okres Jičín.
- Načítání parcel podle aktuálně viditelné části mapy.
- Ukládání dat do cache pro rychlejší načítání.
- Vyhledávání podle parcelního čísla.

V rámci tohoto zadání jsem se soustředil hlavně na funkčnost, jednoduchost a plynulou práci s mapou.