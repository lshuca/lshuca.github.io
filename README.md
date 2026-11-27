# La scienza ha un cuore antico

Sorgenti del sito [lshuca.github.io](https://lshuca.github.io): appunti, esercizi e strumenti di matematica e fisica per le classi dell'IIS Montessori Repetti.

Il sito è fatto con [Hugo](https://gohugo.io) e il tema [TeXify](https://github.com/queensferryme/hugo-theme-texify). Ogni push su `main` lo ricostruisce e lo pubblica tramite GitHub Actions (`.github/workflows/hugo.yaml`).

## In locale

Serve Hugo extended, la stessa versione indicata nel workflow (0.165.0).

```sh
hugo server
```

e poi http://localhost:1313. La cartella `public/` è generata e non va committata.

## Struttura

```
content/
  _index.md              home
  pages/pymath/          appunti di matematica (indice: pymath.md)
  pages/pyphysics/       appunti di fisica (indice: pyphysics.md)
  strumenti/             una pagina per ogni simulazione
  vademecum/             domande di autovalutazione (matematica/ e fisica/)
  nnlc/                  una pagina per ogni edizione della Notte Nazionale
  compiti/               bozza, non pubblicata (draft = true)
data/
  dispense.toml          ordine e sezioni degli appunti (indici e navigazione)
  grafici/               configurazioni dei grafici interattivi riutilizzati
layouts/                 modifiche al tema, che resta intatto in themes/
static/
  css/sito.css           aggiunte allo stile del tema
  js/strumenti/          codice delle simulazioni
  nnlc/<anno>/           pdf delle varie edizioni
  static/img/            immagini delle pagine
```

## Aggiungere una pagina di appunti

Si crea il file nella cartella dell'argomento:

```toml
+++
title = 'Titolo'
description = "Una riga che compare sotto il titolo nell'indice."
date = 2026-10-29T10:00:00+01:00
collegati = ['/pages/...']   # facoltativo: pagine da proporre in "Vedi anche"
+++
```

e se ne aggiunge il percorso (senza `.md`) nella sezione giusta di `data/dispense.toml`, sotto `pagine` oppure `approfondimenti`. Da quel file vengono generati l'indice di Matematica o di Fisica, le briciole di pane, la posizione "Lezione n di N" e i link alla lezione precedente e successiva; non serve toccare `pymath.md` o `pyphysics.md`.

Le formule si scrivono tra `$...$` e `$$...$$`; per il codice html (canvas, script) si usa lo shortcode `rawhtml`. Le pagine con almeno tre titoli `<h2>` ricevono in automatico l'indice "In questa pagina". In fondo a ogni lezione compaiono da sole le pagine strumento che la citano tra la loro `teoria`.

## Aggiungere uno strumento

1. Il codice va in `static/js/strumenti/<nome>.js` e parte da

   ```js
   Strumenti.quando('strumento-<nome>', function (box) {
       // ...
   });
   ```

   Le funzioni comuni (cursori, pulsanti, canvas, frecce) sono in `comune.js`.
2. La pagina va in `content/strumenti/<nome>.md` e lo strumento si inserisce con `{{< strumento "<nome>" >}}`. Nel front matter:

   ```toml
   +++
   title = 'Moto parabolico'
   description = "Una riga per la scheda nell'elenco."
   disciplina = 'fisica'      # 'matematica' o 'fisica': gruppo in cui compare
   # gruppo = 'nnlc'          # al posto di disciplina, per gli strumenti della Notte Nazionale
   weight = 40                # ordine nel gruppo
   teoria = ['/pages/pyphysics/...']   # lezioni collegate, nei due sensi
   +++
   ```

   Anche i simulatori dei vettori (`{{< vecsim type="sum" >}}`, vedi `static/js/vecsim.js`) e i grafici interattivi possono avere una loro pagina strumento.

## Grafici interattivi

Per un grafico nel piano cartesiano non serve scrivere codice: basta lo shortcode `grafico` con la configurazione in JSON.

```
{{< grafico >}}
{
  "x": [-6, 6], "y": [-6, 6],
  "cursori": [{"nome": "m", "min": -5, "max": 5, "passo": 0.1, "val": 2}],
  "curve": [
    {"y": "m * x + 1", "etichetta": "y = mx + 1"},
    {"x": "3 * cos(t)", "y": "2 * sin(t)", "t": [0, 6.29]},
    {"x": "2", "tratteggio": true}
  ],
  "punti": [{"x": "0", "y": "1", "etichetta": "(0, 1)"}],
  "testi": ["coefficiente angolare: {m}"]
}
{{< /grafico >}}
```

Se lo stesso grafico serve in più pagine (per esempio in una lezione e nella pagina strumento) la configurazione va in `data/grafici/<nome>.json` e si richiama con `{{< grafico dati="<nome>" />}}`.

Le curve possono essere `y = f(x)`, parametriche (`x` e `y` in funzione di `t`) o rette verticali (solo `x`). Nelle espressioni si possono usare i cursori e le funzioni `sin`, `cos`, `sqrt`, `abs`, `exp`, `log` (logaritmo naturale), `pow`, `pi`; nei testi le espressioni tra graffe vengono calcolate.

## Vademecum

Le domande di autovalutazione stanno in `content/vademecum/`, una pagina per argomento divisa tra `matematica/` e `fisica/`. Nel front matter:

```toml
+++
title = 'Parabola'
disciplina = 'matematica'
anno = 3            # classe sotto cui compare nell'indice
classi = [3]        # classi indicate sotto il titolo
weight = 40         # ordine dentro la classe
ripasso = ['/pages/pymath/cartesian/parabola/par_intro']
draft = true        # finché è in bozza non viene pubblicata
+++
```

Le domande sono un elenco numerato, con eventuali sottodomande puntate. Sotto ogni domanda c'è la sua risposta rapida, scritta come citazione su una sola riga: sul sito è nascosta e si apre cliccando sulla domanda.

```
1. Cos'è un versore?
    > Un vettore di modulo 1, usato per indicare una direzione e un verso.
    * A cosa servono $\hat\imath$ e $\hat\jmath$?
        > A scrivere un vettore tramite le componenti: $\vec v = v_x\,\hat\imath + v_y\,\hat\jmath$.
```

Le risposte stanno subito sotto la domanda, senza righe vuote (4 spazi prima di `>` per le domande, 8 per le sottodomande). In fondo alla pagina c'è il formulario dell'argomento, scritto con lo shortcode `formulario` come tabelle a due colonne:

```
{{< formulario >}}
**Componenti cartesiane**

| Relazione | Formula |
|---|---|
| Componente lungo $x$ | $v_x = v \cos\theta$ |
{{< /formulario >}}
```

L'intestazione delle tabelle non viene mostrata. Dentro le tabelle il carattere `|` va evitato anche nelle formule: per il valore assoluto si usa `\lvert x \rvert`, per la norma `\Vert \vec v \Vert`. Le bozze si vedono in locale con `hugo server -D`.

## Aggiungere un'edizione della NNLC

Si crea `content/nnlc/<anno>.md` (vedi le edizioni già presenti) e si mettono i pdf in `static/nnlc/<anno>/`. Il `weight` più basso va all'edizione più recente, che compare per prima. La tendina NNLC del menu si aggiorna da sola.

## Compiti degli anni passati

La sezione `content/compiti/` è pronta ma non pubblicata: per pubblicarla basta togliere `draft = true` da `_index.md`, aggiungere le pagine come per la NNLC e la voce nel menu in `hugo.toml` (le tendine si fanno con `parent`, dando a ogni voce un `identifier` diverso).

## Licenza

GPL v3, vedi `LICENSE`.
