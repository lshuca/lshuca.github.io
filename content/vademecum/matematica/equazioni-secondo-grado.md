+++
title = "Equazioni di secondo grado"
disciplina = 'matematica'
anno = 3
classi = [3]
weight = 20
+++

1. Qual è la forma normale di un'equazione di secondo grado?
1. Qual è la formula risolutiva per un'equazione di secondo grado completa?
    * Cosa si intende per equazione completa, spuria, pura e monomia?
    * Qual è il significato algebrico e geometrico del discriminante?
    * Quante soluzioni reali esistono in base al segno del discriminante?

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
