+++
title = "Rette"
disciplina = 'matematica'
anno = 2
classi = [2]
weight = 40
ripasso = ['/pages/pymath/cartesian/rette/rette_intro', '/pages/pymath/cartesian/rette/rette_impl_espl', '/pages/pymath/cartesian/rette/rette_eser', '/pages/pymath/cartesian/rette/rette_fasci', '/pages/pymath/cartesian/rette/rette_form']
+++

1. Come è rappresentata una retta sul piano cartesiano?
1. Qual è l'equazione generale di una retta in forma implicita ed esplicita?
    * Quali rette non possono essere espresse in forma esplicita?
    * Quali sono i significati geometrici di $m$ e $q$ presenti nella forma esplicita di una retta?
    * Come si calcolano i valori di $m$ e $q$?
1. Cosa significa che un punto appartiene ad una retta?
1. Come posso determinare l'equazione di una retta?
    * Come posso determinare l'equazione di una retta passante per due punti?
    * Come posso determinare l'equazione di una retta noto un punto e la quota?
    * Come posso determinare l'equazione di una retta noto un punto ed il coefficiente angolare?
1. Come si trova l'intersezione tra due rette?
    * Che relazione c'è tra due rette parallele (graficamente e analiticamente)?
    * Che relazione c'è tra due rette perpendicolari (graficamente e analiticamente)?
    * Cosa è l'asse di un segmento?
1. Come si trova la distanza di un punto da una retta?

{{< formulario >}}
**Equazione della retta**

| Relazione | Formula |
|---|---|
| Forma implicita | $ax + by + c = 0$ |
| Forma esplicita ($m$ coefficiente angolare, $q$ quota: ordinata del punto di intersezione con l'asse $y$) | $y = mx + q$ |
| Da implicita a esplicita ($b \neq 0$) | $m = -\dfrac{a}{b} \qquad q = -\dfrac{c}{b}$ |
| Rette parallele agli assi (le verticali non hanno forma esplicita) | $y = k \qquad x = k$ |
| Un punto $P(x_0;\, y_0)$ appartiene alla retta se le sue coordinate ne soddisfano l'equazione | $y_0 = m x_0 + q$ |

**Come trovare la retta** ($A(x_A;\, y_A)$, $B(x_B;\, y_B)$, $P(x_0;\, y_0)$)

| Relazione | Formula |
|---|---|
| Coefficiente angolare dati due punti ($x_A \neq x_B$) | $m = \dfrac{y_B - y_A}{x_B - x_A}$ |
| Retta per due punti ($x_A \neq x_B$, $y_A \neq y_B$) | $\dfrac{y - y_A}{y_B - y_A} = \dfrac{x - x_A}{x_B - x_A}$ |
| Retta per un punto con coefficiente angolare $m$ | $y - y_0 = m\,(x - x_0)$ |
| Retta per un punto con quota $q$ nota ($x_0 \neq 0$) | $m = \dfrac{y_0 - q}{x_0}$ |

**Posizione reciproca e distanza** ($r$: $y = mx + q$, $r'$: $y = m'x + q'$)

| Relazione | Formula |
|---|---|
| Intersezione: si risolve il sistema tra le due equazioni | $mx + q = m'x + q'$ |
| Rette parallele | $r \parallel r' \iff m = m'$ |
| Rette perpendicolari (non parallele agli assi) | $r \perp r' \iff m \cdot m' = -1 \qquad m' = -\dfrac{1}{m}$ |
| Asse del segmento $AB$: retta perpendicolare ad $AB$ passante per il punto medio $M$ | $y - y_M = -\dfrac{1}{m_{AB}}\,(x - x_M)$ |
| Distanza di $P(x_0;\, y_0)$ dalla retta $ax + by + c = 0$ | $d = \dfrac{\lvert a x_0 + b y_0 + c \rvert}{\sqrt{a^2 + b^2}}$ |
{{< /formulario >}}
