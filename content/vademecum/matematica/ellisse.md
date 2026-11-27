+++
title = "Ellisse"
disciplina = 'matematica'
anno = 4
classi = [4]
weight = 10
ripasso = ['/vademecum/matematica/circonferenza', '/vademecum/matematica/parabola', '/vademecum/matematica/sistemi', '/pages/pymath/cartesian/ellisse/ellisse_intro', '/pages/pymath/cartesian/circonferenza/circ_intro']
draft = true
+++

1. Come si definisce l'ellisse come luogo geometrico?
    * Come si può disegnare un'ellisse con un filo e due chiodi?
1. Qual è l'equazione dell'ellisse con centro nell'origine e assi sugli assi cartesiani?
    * Qual è il significato di $a$ e $b$?
    * Come si trovano i vertici?
    * Che relazione c'è tra $a$, $b$ e la semidistanza focale $c$?
1. Come si trovano i fuochi? Come si capisce se i fuochi sono sull'asse $x$ o sull'asse $y$?
1. Quali sono le simmetrie dell'ellisse? Perché basta studiarla nel primo quadrante?
1. Cos'è l'eccentricità di un'ellisse? Tra quali valori è compresa e cosa indica?
    * Cosa succede all'ellisse quando l'eccentricità si avvicina a $0$? E quando si avvicina a $1$?
    * Perché la circonferenza si può considerare un'ellisse particolare?
1. Come si verifica se un punto appartiene a un'ellisse? Come si stabilisce se è interno o esterno?
1. Come si disegna un'ellisse data la sua equazione?
    * Come si porta un'equazione del tipo $4x^2 + 9y^2 = 36$ alla forma canonica?
1. Quante condizioni servono per determinare l'equazione di un'ellisse con centro nell'origine?
    * Come si trova l'equazione conoscendo due punti? Un vertice e un fuoco? Un punto e l'eccentricità?
1. Come si studia la posizione reciproca tra retta ed ellisse?
    * Quale è la condizione affinché una retta sia tangente a un'ellisse?
    * Come si trovano le rette tangenti a un'ellisse passanti per un punto esterno?
1. Come cambia l'equazione dell'ellisse se il centro non è nell'origine? (traslazione)
1. Come si calcola l'area di un'ellisse?

{{< formulario >}}
**Ellisse con centro nell'origine** ($a, b > 0$)

| Relazione | Formula |
|---|---|
| Somma costante delle distanze dai fuochi (fuochi sull'asse $x$) | $\overline{PF_1} + \overline{PF_2} = 2a$ |
| Equazione canonica | $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ |
| Vertici | $A_{1,2}(\pm a,\ 0) \qquad B_{1,2}(0,\ \pm b)$ |
| Fuochi sull'asse $x$ ($a > b$) | $F_{1,2}(\pm c,\ 0) \qquad c^2 = a^2 - b^2$ |
| Fuochi sull'asse $y$ ($b > a$) | $F_{1,2}(0,\ \pm c) \qquad c^2 = b^2 - a^2$ |
| Eccentricità ($e = 0$: circonferenza; $e$ vicino a $1$: ellisse schiacciata) | $e = \dfrac{c}{a} \ (a > b) \qquad e = \dfrac{c}{b} \ (b > a) \qquad 0 \le e < 1$ |

**Punti, condizioni, rette**

| Relazione | Formula |
|---|---|
| Punto $P$ appartenente, interno, esterno | $\dfrac{x_P^2}{a^2} + \dfrac{y_P^2}{b^2} = 1 \qquad < 1 \qquad > 1$ |
| Forma canonica: si dividono entrambi i membri per il termine noto | $4x^2 + 9y^2 = 36 \iff \dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ |
| Condizioni necessarie (incognite $a^2$ e $b^2$) | $2$ |
| Retta secante, tangente, esterna (discriminante della risolvente) | $\Delta > 0 \qquad \Delta = 0 \qquad \Delta < 0$ |
| Tangenti da $P(x_0, y_0)$ esterno: fascio e condizione di tangenza | $y - y_0 = m\,(x - x_0) \qquad \Delta(m) = 0$ |

**Traslazione e area**

| Relazione | Formula |
|---|---|
| Ellisse di centro $(x_0, y_0)$ | $\dfrac{(x - x_0)^2}{a^2} + \dfrac{(y - y_0)^2}{b^2} = 1$ |
| Area | $\mathcal{A} = \pi a b$ |
{{< /formulario >}}
