+++
title = "Iperbole"
disciplina = 'matematica'
anno = 4
classi = [4]
weight = 15
ripasso = ['/vademecum/matematica/ellisse', '/vademecum/matematica/rette', '/vademecum/matematica/sistemi', '/pages/pymath/cartesian/iperbole/iperbole_intro', '/pages/pymath/cartesian/ellisse/ellisse_intro']
draft = true
+++

1. Come si definisce l'iperbole come luogo geometrico? Che differenza c'è con la definizione dell'ellisse?
1. Qual è l'equazione dell'iperbole con centro nell'origine e fuochi sull'asse $x$?
    * Qual è il significato di $a$ e $b$?
    * Che relazione c'è tra $a$, $b$ e la semidistanza focale $c$? In cosa differisce da quella dell'ellisse?
1. Come si trovano vertici e fuochi?
    * Come cambia l'equazione se i fuochi sono sull'asse $y$?
    * Come si capisce dall'equazione su quale asse si trovano i fuochi?
1. Cosa sono gli asintoti di un'iperbole? Quali sono le loro equazioni?
    * Come si usa il rettangolo di lati $2a$ e $2b$ per disegnarli?
1. Come si disegna un'iperbole data la sua equazione? Perché è formata da due rami?
1. Cos'è l'eccentricità di un'iperbole? Perché è sempre maggiore di $1$? Cosa indica?
1. Cos'è un'iperbole equilatera? Quali sono i suoi asintoti?
1. Come si scrive l'equazione dell'iperbole equilatera riferita ai propri asintoti, $xy = k$?
    * Dove si trova il grafico se $k > 0$? E se $k < 0$?
    * Che legame c'è con la proporzionalità inversa?
1. Cos'è la funzione omografica $y = \dfrac{ax + b}{cx + d}$? Come si trovano centro e asintoti?
1. Quante condizioni servono per determinare l'equazione di un'iperbole con centro nell'origine?
1. Come si studia la posizione reciproca tra retta e iperbole?
    * Quale è la condizione affinché una retta sia tangente a un'iperbole?
    * Cosa succede se la retta è parallela a un asintoto?
1. Come si riconosce, dall'equazione, quale conica è rappresentata (circonferenza, parabola, ellisse, iperbole)?

{{< formulario >}}
**Iperbole con centro nell'origine** ($a, b > 0$)

| Relazione | Formula |
|---|---|
| Differenza costante (in valore assoluto) delle distanze dai fuochi | $\lvert \overline{PF_1} - \overline{PF_2} \rvert = 2a$ |
| Fuochi sull'asse $x$ | $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1 \qquad A_{1,2}(\pm a,\ 0) \qquad F_{1,2}(\pm c,\ 0)$ |
| Fuochi sull'asse $y$ | $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = -1 \qquad B_{1,2}(0,\ \pm b) \qquad F_{1,2}(0,\ \pm c)$ |
| Semidistanza focale | $c^2 = a^2 + b^2$ |
| Asintoti (diagonali del rettangolo di lati $2a$ e $2b$) | $y = \pm\dfrac{b}{a}\,x$ |
| Eccentricità | $e = \dfrac{c}{a} \ \text{(fuochi su } x\text{)} \qquad e = \dfrac{c}{b} \ \text{(fuochi su } y\text{)} \qquad e > 1$ |

**Iperbole equilatera e funzione omografica**

| Relazione | Formula |
|---|---|
| Iperbole equilatera ($a = b$) e suoi asintoti | $x^2 - y^2 = \pm a^2 \qquad y = \pm x \qquad e = \sqrt{2}$ |
| Riferita agli asintoti ($k > 0$: I e III quadrante; $k < 0$: II e IV quadrante) | $xy = k \iff y = \dfrac{k}{x}$ |
| Funzione omografica ($c \ne 0$, $ad - bc \ne 0$) | $y = \dfrac{ax + b}{cx + d}$ |
| Asintoti e centro della funzione omografica | $x = -\dfrac{d}{c} \qquad y = \dfrac{a}{c} \qquad C\left(-\dfrac{d}{c},\ \dfrac{a}{c}\right)$ |

**Rette e riconoscimento delle coniche**

| Relazione | Formula |
|---|---|
| Retta secante, tangente, esterna (discriminante della risolvente) | $\Delta > 0 \qquad \Delta = 0 \qquad \Delta < 0$ |
| Retta parallela a un asintoto: risolvente di primo grado, al più un punto di intersezione | $m = \pm\dfrac{b}{a}$ |
| Conica $Ax^2 + By^2 + Cx + Dy + E = 0$ (non degenere): circonferenza, ellisse, iperbole, parabola | $A = B \qquad AB > 0,\ A \ne B \qquad AB < 0 \qquad AB = 0$ |
{{< /formulario >}}
