+++
title = "Disequazioni"
disciplina = 'matematica'
anno = 2
classi = [2]
weight = 10
ripasso = ['/pages/pymath/algebra/absval_diseq']
+++

1. Cosa significa risolvere una disequazione e come si rappresentano le sue soluzioni?
    > Significa trovare tutti i valori di $x$ che rendono vera la disuguaglianza; di solito sono infiniti e formano intervalli. Si rappresentano con una disuguaglianza (es. $x > 2$), sulla retta reale (estremo pieno se incluso, vuoto se escluso) o con la notazione degli intervalli.
1. Quali sono i principi di equivalenza per le disequazioni? In particolare, cosa accade quando si moltiplica o si divide per un numero negativo?
    > Si può sommare la stessa quantità ad ambo i membri e moltiplicare o dividere per uno stesso numero positivo senza cambiare il verso. Se si moltiplica o divide per un numero negativo il verso si inverte: $A < B \iff kA > kB$ con $k < 0$.
1. Come si risolve una disequazione di primo grado?
    > Con i principi di equivalenza si arriva alla forma $ax > b$ e si divide per $a$: se $a > 0$ si ottiene $x > \dfrac{b}{a}$, se $a < 0$ si inverte il verso e $x < \dfrac{b}{a}$.
1. Come si risolve una disequazione di secondo grado?
    > Si porta nella forma $ax^2 + bx + c > 0$ (o $< 0$) con $a > 0$, si risolve l'equazione associata $ax^2 + bx + c = 0$ e, in base al segno di $\Delta$, si scelgono i valori di $x$ in cui il trinomio ha il segno richiesto.
    * Come si studia il segno di un prodotto di fattori?
        > Si studia separatamente quando ogni fattore è positivo, si riportano i segni in una tabella e si applica la regola dei segni: il prodotto è positivo dove c'è un numero pari di fattori negativi.
    * Come si risolve una disequazione di secondo grado senza l'utilizzo dello studio del segno?
        > Con $a > 0$ e $\Delta > 0$: il trinomio è positivo per valori esterni alle radici ($x < x_1 \vee x > x_2$) e negativo per valori interni ($x_1 < x < x_2$). Se $\Delta = 0$ è positivo per $x \neq x_1$, se $\Delta < 0$ è sempre positivo: in entrambi i casi non è mai negativo.
1. Come si risolve una disequazione fratta?
    > Si porta tutto al primo membro nella forma $\dfrac{N(x)}{D(x)} > 0$ (senza mai moltiplicare per il denominatore), si studia il segno di $N(x)$ e di $D(x)$, si combinano con la regola dei segni e si escludono i valori che annullano il denominatore.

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
