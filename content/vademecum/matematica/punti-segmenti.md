+++
title = "Punti e segmenti"
disciplina = 'matematica'
anno = 2
classi = [2]
weight = 30
ripasso = ['/pages/pymath/cartesian/intro_cart', '/pages/pymath/cartesian/points_segments']
+++

1. Come si definiscono le coordinate cartesiane di un punto?
    > Si fissano due rette orientate perpendicolari (asse $x$ e asse $y$) che si incontrano nell'origine $O$. Da un punto $P$ si tracciano le perpendicolari agli assi: i numeri letti sull'asse $x$ e sull'asse $y$ sono l'ascissa e l'ordinata, e si scrive $P(x_P;\, y_P)$.
1. Come si calcola la distanza tra due punti $A(x_A,y_A)$ e $B(x_B,y_B)$?
    > Con il teorema di Pitagora: $\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$. Se i due punti hanno la stessa ordinata (o la stessa ascissa) basta il valore assoluto della differenza delle ascisse (o delle ordinate).
1. Come si trova il punto medio di un segmento AB?
    > Le sue coordinate sono la media di quelle degli estremi: $x_M = \dfrac{x_A + x_B}{2}$, $y_M = \dfrac{y_A + y_B}{2}$.
1. Come si verifica che un punto appartenga a un luogo geometrico espresso in forma analitica?
    > Si sostituiscono le coordinate del punto nell'equazione del luogo: se si ottiene un'uguaglianza vera il punto appartiene al luogo, altrimenti no. Ad esempio $P(1;\, 3)$ appartiene alla retta $y = 2x + 1$ perché $3 = 2 \cdot 1 + 1$.

{{< formulario >}}
**Punti e segmenti** ($A(x_A;\, y_A)$ e $B(x_B;\, y_B)$)

| Relazione | Formula |
|---|---|
| Distanza tra due punti con la stessa ordinata (segmento orizzontale) | $\overline{AB} = \lvert x_B - x_A \rvert$ |
| Distanza tra due punti con la stessa ascissa (segmento verticale) | $\overline{AB} = \lvert y_B - y_A \rvert$ |
| Distanza tra due punti (teorema di Pitagora) | $\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ |
| Punto medio $M$ del segmento $AB$ | $x_M = \dfrac{x_A + x_B}{2} \qquad y_M = \dfrac{y_A + y_B}{2}$ |
| Un punto $P(x_P;\, y_P)$ appartiene a un luogo di equazione $f(x, y) = 0$ se le sue coordinate la soddisfano | $P \in \text{luogo} \iff f(x_P, y_P) = 0$ |
{{< /formulario >}}
