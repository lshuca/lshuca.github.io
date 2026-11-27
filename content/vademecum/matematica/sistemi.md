+++
title = "Sistemi di equazioni e disequazioni"
disciplina = 'matematica'
anno = 2
classi = [2]
weight = 20
+++

1. Cosa significa trovare la soluzione di un sistema di equazioni?
    > Significa trovare i valori delle incognite, cioè la coppia $(x;\, y)$, che soddisfano contemporaneamente tutte le equazioni. Graficamente è il punto di intersezione delle rette che rappresentano le equazioni.
1. Quali sono i principali metodi per risolvere un sistema lineare di due equazioni in due incognite?
    > Sostituzione (si ricava un'incognita da un'equazione e la si sostituisce nell'altra), confronto (si ricava la stessa incognita da entrambe e si uguagliano), riduzione (si sommano le equazioni moltiplicate per opportuni numeri per eliminare un'incognita) e Cramer ($x = \dfrac{D_x}{D}$, $y = \dfrac{D_y}{D}$).
1. Quando un sistema lineare è determinato, indeterminato o impossibile?
    > Determinato se $D = ab' - a'b \neq 0$ (una soluzione, rette incidenti); impossibile se $\dfrac{a}{a'} = \dfrac{b}{b'} \neq \dfrac{c}{c'}$ (rette parallele distinte); indeterminato se $\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}$ (infinite soluzioni, rette coincidenti).
1. Come si risolve un sistema di disequazioni?
    > Si risolve separatamente ogni disequazione, si riportano le soluzioni su uno stesso grafico e si prendono i valori comuni a tutte (intersezione): ad esempio $x > 1$ e $x < 4$ danno $1 < x < 4$.

{{< formulario >}}
**Sistema lineare** ($ax + by = c$ e $a'x + b'y = c'$)

| Relazione | Formula |
|---|---|
| Soluzione: coppia $(x;\, y)$ che soddisfa entrambe le equazioni | $a x_0 + b y_0 = c \qquad a' x_0 + b' y_0 = c'$ |
| Metodo di Cramer: determinanti | $D = ab' - a'b \qquad D_x = cb' - c'b \qquad D_y = ac' - a'c$ |
| Metodo di Cramer: soluzione ($D \neq 0$) | $x = \dfrac{D_x}{D} \qquad y = \dfrac{D_y}{D}$ |
| Metodo di riduzione: si sommano le equazioni moltiplicate per numeri scelti in modo da eliminare un'incognita | $b' \cdot (ax + by) - b \cdot (a'x + b'y) = b'c - bc' \;\Rightarrow\; (ab' - a'b)\,x = cb' - c'b$ |

**Determinato, indeterminato, impossibile** (coefficienti diversi da zero)

| Relazione | Formula |
|---|---|
| Determinato: una sola soluzione (rette incidenti) | $D \neq 0 \iff \dfrac{a}{a'} \neq \dfrac{b}{b'}$ |
| Impossibile: nessuna soluzione (rette parallele distinte) | $\dfrac{a}{a'} = \dfrac{b}{b'} \neq \dfrac{c}{c'}$ |
| Indeterminato: infinite soluzioni (rette coincidenti) | $\dfrac{a}{a'} = \dfrac{b}{b'} = \dfrac{c}{c'}$ |

**Sistemi di disequazioni**

| Relazione | Formula |
|---|---|
| Si risolve ogni disequazione e si prendono i valori comuni a tutte (intersezione delle soluzioni) | $S = S_1 \cap S_2 \qquad \begin{cases} x > 1 \\ x < 4 \end{cases} \;\Rightarrow\; 1 < x < 4$ |
{{< /formulario >}}
