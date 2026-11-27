+++
title = "Frazioni algebriche e scomposizioni"
disciplina = 'matematica'
anno = 3
classi = [3]
weight = 10
ripasso = ['/vademecum/matematica/prodotti-notevoli']
+++

1. Come si esegue la divisione tra due polinomi? Cosa sono quoziente e resto?
1. Cosa dice il teorema del resto? E il teorema di Ruffini?
    * Come si usa la regola di Ruffini per scomporre un polinomio?
    * Come si scelgono gli zeri da provare?
1. Quali metodi di scomposizione conoscete (raccoglimento totale e parziale, prodotti notevoli, trinomio di secondo grado, Ruffini)? In che ordine conviene provarli?
    * Quando un polinomio si dice irriducibile?
1. Come si calcolano MCD e mcm tra polinomi?
1. Cos'è una frazione algebrica? Cosa sono le sue condizioni di esistenza?
1. Come si semplifica una frazione algebrica?
1. Come si eseguono somma, prodotto, divisione e potenza di frazioni algebriche?
1. Come si risolve un'equazione fratta di primo grado? Perché bisogna controllare le soluzioni alla fine?

{{< formulario >}}
**Divisione tra polinomi**

| Relazione | Formula |
|---|---|
| Divisione con quoziente $Q$ e resto $R$ | $A(x) = B(x) \cdot Q(x) + R(x) \qquad \deg R < \deg B$ |
| Teorema del resto: resto della divisione $P(x) : (x - \alpha)$ | $R = P(\alpha)$ |
| Teorema di Ruffini | $P(\alpha) = 0 \iff P(x) = (x - \alpha)\,Q(x)$ |
| Zeri razionali da provare ($p$ divisore del termine noto, $q$ divisore del coefficiente direttivo) | $\alpha = \pm\dfrac{p}{q}$ |

**Scomposizione** (si provano i metodi in quest'ordine)

| Relazione | Formula |
|---|---|
| Raccoglimento totale | $ab + ac = a\,(b + c)$ |
| Raccoglimento parziale | $ax + ay + bx + by = (a + b)(x + y)$ |
| Prodotti notevoli | $a^2 - b^2 = (a + b)(a - b) \qquad a^2 \pm 2ab + b^2 = (a \pm b)^2$ |
| Trinomio di secondo grado con radici $x_1$, $x_2$ | $ax^2 + bx + c = a\,(x - x_1)(x - x_2)$ |
| Ruffini: se $P(k) = 0$ allora | $P(x) = (x - k)\,Q(x)$ |

**Frazioni algebriche**

| Relazione | Formula |
|---|---|
| Condizioni di esistenza | $\dfrac{A(x)}{B(x)} \qquad \text{C.E.: } B(x) \ne 0$ |
| Semplificazione di un fattore comune $C \ne 0$ | $\dfrac{A \cdot C}{B \cdot C} = \dfrac{A}{B}$ |
| MCD (fattori comuni, esponente minimo) e mcm (fattori comuni e non comuni, esponente massimo), dopo aver scomposto | $\text{MCD}\big(x^2(x-1),\ x(x-1)^2\big) = x(x-1) \qquad \text{mcm} = x^2(x-1)^2$ |

**Operazioni ed equazioni fratte**

| Relazione | Formula |
|---|---|
| Somma (si usa come denominatore il mcm) | $\dfrac{A}{B} + \dfrac{C}{D} = \dfrac{AD + BC}{BD}$ |
| Prodotto | $\dfrac{A}{B} \cdot \dfrac{C}{D} = \dfrac{AC}{BD}$ |
| Divisione ($C \ne 0$) | $\dfrac{A}{B} : \dfrac{C}{D} = \dfrac{A}{B} \cdot \dfrac{D}{C}$ |
| Potenza | $\left(\dfrac{A}{B}\right)^n = \dfrac{A^n}{B^n}$ |
| Equazione fratta: si scartano le soluzioni che annullano un denominatore | $\dfrac{A(x)}{B(x)} = 0 \iff A(x) = 0 \ \land \ B(x) \ne 0$ |
{{< /formulario >}}
