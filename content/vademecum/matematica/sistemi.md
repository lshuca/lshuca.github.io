+++
title = "Sistemi di equazioni e disequazioni"
disciplina = 'matematica'
anno = 2
classi = [2, 3]
weight = 20
+++

1. Cosa significa trovare la soluzione di un sistema di equazioni?
1. Quali sono i principali metodi per risolvere un sistema lineare di due equazioni in due incognite?
1. Quando un sistema lineare è determinato, indeterminato o impossibile?
1. Come si risolve un sistema di disequazioni?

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
