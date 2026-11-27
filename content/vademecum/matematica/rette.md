+++
title = "Rette"
disciplina = 'matematica'
anno = 2
classi = [2]
weight = 40
ripasso = ['/pages/pymath/cartesian/rette/rette_intro', '/pages/pymath/cartesian/rette/rette_impl_espl', '/pages/pymath/cartesian/rette/rette_eser', '/pages/pymath/cartesian/rette/rette_fasci', '/pages/pymath/cartesian/rette/rette_form']
+++

1. Come è rappresentata una retta sul piano cartesiano?
    > Una retta è l'insieme dei punti le cui coordinate soddisfano un'equazione di primo grado in $x$ e $y$. Per disegnarla bastano due suoi punti.
1. Qual è l'equazione generale di una retta in forma implicita ed esplicita?
    > Forma implicita: $ax + by + c = 0$. Forma esplicita: $y = mx + q$, che si ottiene ricavando $y$ dalla forma implicita quando $b \neq 0$.
    * Quali rette non possono essere espresse in forma esplicita?
        > Le rette verticali, parallele all'asse $y$, di equazione $x = k$: nell'equazione non compare la $y$, quindi non si può ricavare.
    * Quali sono i significati geometrici di $m$ e $q$ presenti nella forma esplicita di una retta?
        > $m$ è il coefficiente angolare, cioè la pendenza: di quanto varia $y$ quando $x$ aumenta di 1 ($m > 0$ retta crescente, $m < 0$ decrescente, $m = 0$ orizzontale). $q$ è la quota, l'ordinata del punto $(0;\, q)$ in cui la retta interseca l'asse $y$.
    * Come si calcolano i valori di $m$ e $q$?
        > Dalla forma implicita: $m = -\dfrac{a}{b}$ e $q = -\dfrac{c}{b}$. Dati due punti: $m = \dfrac{y_B - y_A}{x_B - x_A}$, poi $q$ si ricava sostituendo le coordinate di un punto in $y = mx + q$.
1. Cosa significa che un punto appartiene ad una retta?
    > Significa che le sue coordinate soddisfano l'equazione della retta: sostituendo si ottiene un'uguaglianza vera, $y_0 = m x_0 + q$. Graficamente il punto sta sulla retta.
1. Come posso determinare l'equazione di una retta?
    > Servono due condizioni: due punti, oppure un punto e il coefficiente angolare, oppure un punto e la quota (oppure direttamente $m$ e $q$).
    * Come posso determinare l'equazione di una retta passante per due punti?
        > Con la formula $\dfrac{y - y_A}{y_B - y_A} = \dfrac{x - x_A}{x_B - x_A}$, oppure calcolando $m = \dfrac{y_B - y_A}{x_B - x_A}$ e usando $y - y_A = m\,(x - x_A)$. Se $x_A = x_B$ la retta è verticale, $x = x_A$; se $y_A = y_B$ è orizzontale, $y = y_A$.
    * Come posso determinare l'equazione di una retta noto un punto e la quota?
        > Si sostituiscono in $y = mx + q$ la quota $q$ e le coordinate di $P$ e si ricava il coefficiente angolare: $m = \dfrac{y_0 - q}{x_0}$.
    * Come posso determinare l'equazione di una retta noto un punto ed il coefficiente angolare?
        > Si usa l'equazione del fascio di rette per $P$: $y - y_0 = m\,(x - x_0)$, e poi la si porta in forma esplicita.
1. Come si trova l'intersezione tra due rette?
    > Si risolve il sistema formato dalle due equazioni: la soluzione $(x;\, y)$ è il punto di intersezione. Con le rette in forma esplicita si parte da $mx + q = m'x + q'$.
    * Che relazione c'è tra due rette parallele (graficamente e analiticamente)?
        > Graficamente non si incontrano mai (o coincidono); analiticamente hanno lo stesso coefficiente angolare: $m = m'$.
    * Che relazione c'è tra due rette perpendicolari (graficamente e analiticamente)?
        > Graficamente formano un angolo retto; analiticamente i coefficienti angolari sono antireciproci: $m \cdot m' = -1$, cioè $m' = -\dfrac{1}{m}$.
    * Cosa è l'asse di un segmento?
        > È la retta perpendicolare al segmento $AB$ passante per il suo punto medio $M$; è il luogo dei punti equidistanti da $A$ e da $B$. Equazione: $y - y_M = -\dfrac{1}{m_{AB}}\,(x - x_M)$.
1. Come si trova la distanza di un punto da una retta?
    > Si scrive la retta in forma implicita $ax + by + c = 0$ e si applica la formula $d = \dfrac{\lvert a x_0 + b y_0 + c \rvert}{\sqrt{a^2 + b^2}}$.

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
