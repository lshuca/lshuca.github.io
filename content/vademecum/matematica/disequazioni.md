+++
title = "Disequazioni"
disciplina = 'matematica'
anno = 2
classi = [2, 3]
weight = 10
ripasso = ['/pages/pymath/algebra/absval_diseq']
+++

1. Cosa significa risolvere una disequazione e come si rappresentano le sue soluzioni?
1. Quali sono i principi di equivalenza per le disequazioni? In particolare, cosa accade quando si moltiplica o si divide per un numero negativo?
1. Come si risolve una disequazione di primo grado?
1. Come si risolve una disequazione di secondo grado?
    * Come si studia il segno di un prodotto di fattori?
    * Come si risolve una disequazione di secondo grado senza l'utilizzo dello studio del segno?
1. Come si risolve una disequazione fratta?

{{< formulario >}}
**Principi di equivalenza**

| Relazione | Formula |
|---|---|
| Si può sommare la stessa quantità ad ambo i membri | $A < B \iff A + C < B + C$ |
| Moltiplicando per un numero positivo il verso si conserva | $A < B \iff kA < kB \qquad k > 0$ |
| Moltiplicando per un numero negativo il verso si inverte | $A < B \iff kA > kB \qquad k < 0$ |

**Primo grado**

| Relazione | Formula |
|---|---|
| Coefficiente positivo | $ax > b \qquad a > 0 \qquad \Rightarrow \qquad x > \dfrac{b}{a}$ |
| Coefficiente negativo (si inverte il verso) | $ax > b \qquad a < 0 \qquad \Rightarrow \qquad x < \dfrac{b}{a}$ |

**Secondo grado e fratte** ($a > 0$; $x_1 < x_2$ radici dell'equazione associata, $\Delta = b^2 - 4ac$)

| Relazione | Formula |
|---|---|
| Regola dei segni: un prodotto è positivo se ha un numero pari di fattori negativi | $A \cdot B > 0 \iff A, B \text{ concordi} \qquad A \cdot B < 0 \iff A, B \text{ discordi}$ |
| $\Delta > 0$: valori esterni o interni alle radici | $ax^2 + bx + c > 0 \iff x < x_1 \vee x > x_2 \qquad ax^2 + bx + c < 0 \iff x_1 < x < x_2$ |
| $\Delta = 0$: il trinomio è un quadrato, si annulla solo in $x_1$ | $ax^2 + bx + c > 0 \iff x \neq x_1 \qquad ax^2 + bx + c < 0 \text{ mai}$ |
| $\Delta < 0$: il trinomio ha sempre il segno di $a$ | $ax^2 + bx + c > 0 \;\; \forall x \in \mathbb{R} \qquad ax^2 + bx + c < 0 \text{ mai}$ |
| Disequazione fratta: si studia il segno di numeratore e denominatore, escludendo gli zeri del denominatore | $\dfrac{N(x)}{D(x)} > 0 \qquad N(x) > 0 \qquad D(x) > 0 \qquad D(x) \neq 0$ |
{{< /formulario >}}
