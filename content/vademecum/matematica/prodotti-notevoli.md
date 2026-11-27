+++
title = "Prodotti notevoli e scomposizioni"
disciplina = 'matematica'
anno = 1
classi = [1]
weight = 10
+++

1. Come si calcola il seguente prodotto notevole?
    > Si applica la regola corrispondente senza svolgere tutti i prodotti termine per termine: ogni prodotto notevole ha uno sviluppo fisso da ricordare.
    * lo sviluppo di un binomio
        > Il prodotto di due binomi si sviluppa moltiplicando ogni termine del primo per ogni termine del secondo: $(a + b)(c + d) = ac + ad + bc + bd$. Per le potenze $(a + b)^n$ i coefficienti si leggono dal triangolo di Tartaglia.
    * il quadrato di un binomio
        > $(a + b)^2 = a^2 + 2ab + b^2$: quadrato del primo, più il doppio prodotto, più il quadrato del secondo (con $a - b$ il doppio prodotto è negativo).
    * il cubo di un binomio
        > $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$: cubo del primo, triplo prodotto del quadrato del primo per il secondo, triplo prodotto del primo per il quadrato del secondo, cubo del secondo.
    * il prodotto somma per differenza
        > $(a + b)(a - b) = a^2 - b^2$: il quadrato del primo meno il quadrato del secondo.
    * il quadrato di un trinomio
        > $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$: la somma dei quadrati dei tre termini più tutti i doppi prodotti.
1. Come posso scomporre i precedenti prodotti notevoli?
    > Si leggono le formule da destra a sinistra: si riconosce la forma del polinomio e lo si riscrive come prodotto, ad esempio $x^2 - 9 = (x + 3)(x - 3)$ e $x^2 + 6x + 9 = (x + 3)^2$.
1. Come si scompone il trinomio speciale?
    > Per $x^2 + s\,x + p$ si cercano due numeri $m$ e $n$ con somma $s$ e prodotto $p$; allora $x^2 + s\,x + p = (x + m)(x + n)$. Ad esempio $x^2 + 5x + 6 = (x + 2)(x + 3)$.
1. Come si scompone il trinomio "super" speciale?
    > Per $ax^2 + bx + c$ si cercano due numeri $m$ e $n$ con $m + n = b$ e $m \cdot n = a \cdot c$, si spezza $bx$ in $m\,x + n\,x$ e si raccoglie parzialmente. Ad esempio $2x^2 + 7x + 3 = 2x^2 + 6x + x + 3 = 2x\,(x + 3) + (x + 3) = (2x + 1)(x + 3)$.
1. Come si raccoglie totalmente?
    > Si mette in evidenza il MCD di tutti i termini e si scrive tra parentesi il quoziente di ogni termine per il MCD: $ab + ac = a\,(b + c)$, ad esempio $6x^2 + 9x = 3x\,(2x + 3)$.
1. Come si raccoglie parzialmente?
    > Si raggruppano i termini, si raccoglie in ogni gruppo e, se tra parentesi compare lo stesso fattore, lo si raccoglie totalmente: $ax + ay + bx + by = a\,(x + y) + b\,(x + y) = (a + b)(x + y)$.

{{< formulario >}}
**Prodotti notevoli** (letti da destra a sinistra danno la scomposizione)

| Relazione | Formula |
|---|---|
| Prodotto di due binomi | $(a + b)(c + d) = ac + ad + bc + bd$ |
| Quadrato di un binomio | $(a + b)^2 = a^2 + 2ab + b^2 \qquad (a - b)^2 = a^2 - 2ab + b^2$ |
| Cubo di un binomio | $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3 \qquad (a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ |
| Potenza di un binomio (coefficienti dal triangolo di Tartaglia) | $(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$ |
| Somma per differenza (differenza di quadrati) | $(a + b)(a - b) = a^2 - b^2$ |
| Quadrato di un trinomio | $(a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc$ |

**Trinomi di secondo grado**

| Relazione | Formula |
|---|---|
| Trinomio speciale: cercare due numeri con somma $s$ e prodotto $p$ | $x^2 + s\,x + p = (x + m)(x + n) \qquad m + n = s \qquad m \cdot n = p$ |
| Trinomio "super" speciale: cercare due numeri con somma $b$ e prodotto $a \cdot c$, spezzare il termine in $x$ e raccogliere parzialmente | $ax^2 + bx + c = ax^2 + m\,x + n\,x + c \qquad m + n = b \qquad m \cdot n = a \cdot c$ |

**Raccoglimenti**

| Relazione | Formula |
|---|---|
| Raccoglimento totale (si raccoglie il MCD dei termini) | $ab + ac = a\,(b + c)$ |
| Raccoglimento parziale | $ax + ay + bx + by = a\,(x + y) + b\,(x + y) = (a + b)(x + y)$ |
{{< /formulario >}}
