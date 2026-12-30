# Portfolio di Gabriele Iannotta

Sito statico: non serve installare programmi, database, server o framework. Puoi usarlo su GitHub Pages anche con un account gratuito e un repository pubblico.

## 1. Aprire il sito

Estrai tutto lo ZIP in una cartella. Apri **index.html** con un doppio clic.
Non aprire il file direttamente dall'interno dello ZIP: le pagine devono trovare le altre cartelle.

## 2. Cosa modificare

| File o cartella | A cosa serve |
| --- | --- |
| index.html | Home: presentazione, titoli e sezioni |
| biografia.html | Biografia e riconoscimenti |
| portfolio.html | Titolo, introduzione e filtri della selezione |
| lavori.html | Titolo e introduzione dell'archivio |
| regia.html | Presentazione della regia |
| curriculum.html | Voci del curriculum |
| nuovi-progetti.html | Titolo della pagina delle novità |
| dati/profilo.js | Contatti, social, foto, video e PDF |
| dati/lavori.js | Tutti i lavori, utilizzati nelle diverse pagine |
| dati/novita.js | Progetti in arrivo e annunci |
| css/stile.css | Colori, caratteri, dimensioni e impaginazione |
| js/sito.js | Menu, filtri, schede, collegamenti ai media: normalmente non serve modificarlo |
| media/ | Cartelle per immagini, video, audio e documenti |

### Cambiare un testo

Apri il file della relativa pagina con un editor di testo (anche Blocco note o un editor come VS Code).
Cerca la frase da sostituire. Modifica **solo il testo** fra i tag, per esempio:

```html
<p>[Breve introduzione dell’artista.]</p>
```

diventa

```html
<p>Scrivi qui la tua presentazione.</p>
```

Non cancellare i simboli < e >. Salva il file e aggiorna la pagina nel browser.
Per il nome presente nelle intestazioni e nei titoli delle schede del browser, modifica anche i
tag title e il logo all'inizio dei sette file HTML, se necessario.

### Inserire foto, audio, video e PDF

1. Copia i file nelle cartelle sotto media/. Usa nomi semplici senza spazi o accenti.
2. Apri dati/profilo.js, cerca la voce appropriata.
3. Scrivi il percorso tra le virgolette. Ad esempio:

```js
"hero": "media/foto/ritratto.jpg",
```

Per il curriculum, salva il file in media/documenti/ e usa:

```js
"curriculumPDF": "media/documenti/curriculum.pdf",
```

Per i video usa preferibilmente MP4 e per gli audio MP3. I lettori sono reali quando inserisci un file.
Le voci vuote mantengono i segnaposto. Per video su piattaforme esterne, usa il campo link nei lavori (una pagina YouTube/Vimeo non è un file MP4). Per un video molto grande è preferibile collegare la piattaforma esterna.

### Aggiungere un nuovo lavoro

Apri dati/lavori.js. Copia un blocco completo da una parentesi graffa aperta fino a quella chiusa,
inseriscilo nell'elenco e separalo dagli altri con una virgola. Modifica i campi:

```js
{
  "id": 10,
  "cat": "cinema",
  "title": "Il mio nuovo film",
  "year": 2026,
  "role": "Regista",
  "by": "Cortometraggio",
  "director": "Nome del regista",
  "prod": "Produzione",
  "genre": "",
  "venue": "",
  "desc": "Descrizione del progetto.",
  "image": "media/foto/locandina.jpg",
  "audio": "",
  "video": "",
  "link": "",
  "photos": ["media/foto/scena-1.jpg", "media/foto/scena-2.jpg"],
  "featured": true,
  "portfolio": true,
  "directed": true
}
```

- id: un numero diverso da ogni altro lavoro.
- cat: radio, cinema oppure palco.
- featured: true per apparire in Home.
- portfolio: true per comparire nella selezione Portfolio.
- directed: true per comparire nella sezione Regia.
- Tutti i lavori compaiono comunque in Lavori.
- Se non hai un file, lascia la voce vuota, ad esempio "image": "" o "photos": [].

Mantieni le virgolette intorno al testo, le virgole tra i campi e tra i blocchi,
e non mettere virgolette intorno a true, false o ai numeri. Se devi usare virgolette
nel testo, preferisci le caporali «…» o le virgolette tipografiche “…” per non interrompere il codice.

Per le novità usa lo stesso metodo in dati/novita.js.

### Cambiare colori

Nel file css/stile.css, all'inizio trovi i colori base:
- --g: verde principale
- --k: colore scuro
- --w: bianco

Per cambiare il verde puoi sostituire #285B43 con il codice del colore preferito.
La modalità scura segue le impostazioni del dispositivo.

## 3. Mettere online gratis con GitHub Pages

1. Crea un account su https://github.com, se non ne hai uno.
2. Crea un repository **Public**, per esempio portfolio.
3. Dopo aver estratto lo ZIP, carica **il contenuto** della cartella portfolio-github (file HTML e cartelle) nella radice del repository, con Add file → Upload files. Non caricare lo ZIP o la cartella contenitore.
4. Controlla che index.html sia visibile direttamente nell'elenco principale del repository.
5. Concludi con Commit changes.
6. Nel repository apri Settings → Pages.
7. In Build and deployment, imposta Source su Deploy from a branch.
8. Seleziona main (o il branch dove hai caricato i file), /(root) e Save.
9. Dopo la pubblicazione, il sito sarà disponibile all'indirizzo indicato in Pages, di norma https://TUO-USERNAME.github.io/portfolio/.

La struttura usa percorsi relativi (css/stile.css, media/foto/...), quindi funziona anche in un repository di progetto.
Il file nascosto .nojekyll è incluso e istruisce GitHub Pages a servire i file statici senza elaborazione Jekyll.
Se l'upload via browser non lo include, puoi crearlo dal repository tramite Add file → Create new file, con nome .nojekyll.

Guida ufficiale: https://docs.github.com/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 4. Aggiornare in futuro

Modifica un file sul tuo computer e ricaricalo nello stesso percorso del repository;
oppure apri il file di testo su GitHub, clicca la matita, modifica e salva con Commit changes.
GitHub Pages ripubblica il sito quando il branch cambia.

Prima della pubblicazione, sostituisci i contenuti dimostrativi e verifica i contatti e i collegamenti.
Il repository pubblico e tutti i suoi file saranno visibili: non caricare dati privati o materiali che non vuoi distribuire.
Il sito non è stato pubblicato direttamente: questo è il pacchetto da caricare.
