+++
title = "Equazioni di secondo grado"
disciplina = 'matematica'
anno = 3
classi = [3]
weight = 20
+++

1. Qual è la forma normale di un'equazione di secondo grado?
    > $ax^2 + bx + c = 0$ con $a \ne 0$: tutti i termini al primo membro, ordinati per grado decrescente, e $0$ al secondo membro.
1. Qual è la formula risolutiva per un'equazione di secondo grado completa?
    > $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$, dove $\Delta = b^2 - 4ac$ è il discriminante.
    * Cosa si intende per equazione completa, spuria, pura e monomia?
        > Completa: $a$, $b$, $c$ tutti diversi da zero. Spuria: $c = 0$, si raccoglie $x$; pura: $b = 0$, si isola $x^2$; monomia: $b = c = 0$, con soluzione $x = 0$ doppia.
    * Qual è il significato algebrico e geometrico del discriminante?
        > Algebricamente $\Delta = b^2 - 4ac$ è il numero sotto radice nella formula risolutiva e decide quante soluzioni reali ci sono. Geometricamente dice quante volte la parabola $y = ax^2 + bx + c$ interseca l'asse $x$.
    * Quante soluzioni reali esistono in base al segno del discriminante?
        > $\Delta > 0$: due soluzioni reali distinte; $\Delta = 0$: due soluzioni coincidenti $x_1 = x_2 = -\dfrac{b}{2a}$; $\Delta < 0$: nessuna soluzione reale.

{{< formulario >}}
**Formula risolutiva**

| Relazione | Formula |
|---|---|
| Forma normale | $ax^2 + bx + c = 0 \qquad a \ne 0$ |
| Discriminante | $\Delta = b^2 - 4ac$ |
| Formula risolutiva | $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ |

**Numero di soluzioni reali** (intersezioni della parabola $y = ax^2 + bx + c$ con l'asse $x$)

| Relazione | Formula |
|---|---|
| $\Delta > 0$: due soluzioni reali distinte (parabola secante l'asse $x$) | $x_1 \ne x_2$ |
| $\Delta = 0$: due soluzioni coincidenti (parabola tangente all'asse $x$) | $x_1 = x_2 = -\dfrac{b}{2a}$ |
| $\Delta < 0$: nessuna soluzione reale (parabola che non interseca l'asse $x$) | $S = \varnothing$ |

**Equazioni incomplete**

| Relazione | Formula |
|---|---|
| Pura ($b = 0$): soluzioni reali solo se $\dfrac{c}{a} < 0$ | $ax^2 + c = 0 \implies x = \pm\sqrt{-\dfrac{c}{a}}$ |
| Spuria ($c = 0$) | $ax^2 + bx = 0 \implies x\,(ax + b) = 0 \implies x_1 = 0 \qquad x_2 = -\dfrac{b}{a}$ |
| Monomia ($b = c = 0$) | $ax^2 = 0 \implies x_1 = x_2 = 0$ |
{{< /formulario >}}
