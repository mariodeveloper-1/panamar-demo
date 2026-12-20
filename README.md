# Panamar · Lobster Roll

Sorgenti dell'anteprima privata, con il fix che fa passare il bordo del pane davanti agli ingredienti. Concept non ufficiale. Le immagini del prodotto sono generate, non fotogrammi del Reel.

## Avvio in locale

Estrai lo ZIP e apri `index.html` in Safari o Chrome. Non ci sono dipendenze né build. Se preferisci un server locale, dalla cartella estratta:

```sh
python3 -m http.server 8000
```

Apri <http://localhost:8000>. Le immagini e l'animazione funzionano anche senza connessione; i link a Panamar e Glovo sono esterni.

## Dove mettere mano

- `index.html`: testo, link, struttura della scena e ordine degli strati.
- `style.css`: grafica, altezze della sezione sticky, posizioni, responsività e reduced motion.
- `scroll.js`: progressione dello scroll, ingresso degli ingredienti ed etichette.
- `assets/`: WebP trasparenti del bun, della maionese, dell'iceberg, dei crostacei e del bordo anteriore del pane. Il bordo è disegnato sopra il ripieno.

## Prossima iterazione: 360°

La scena attuale usa strati 2D; una rotazione CSS mostrerebbe solo dei piani di taglio. Per un vero 360° serve un modello GLB texturizzato anche sui lati e sul retro, idealmente con pane e ripieni separati. Mantieni lo scroll per il montaggio; da panino completo, lascia ruotare il modello trascinando con mouse o dito. Tieni la versione statica come fallback.
