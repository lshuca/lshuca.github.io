+++
title = "Parabola"
disciplina = 'matematica'
anno = 3
classi = [3]
weight = 40
ripasso = ['/pages/pymath/cartesian/parabola/par_intro', '/pages/pymath/cartesian/parabola/par_dirx', '/pages/pymath/cartesian/parabola/par_eser', '/pages/pymath/cartesian/parabola/par_intersezioni']
+++

1. Qual è l'equazione della parabola con asse di simmetria parallelo all'asse $y$?
    > $y = ax^2 + bx + c$ con $a \ne 0$.
    * Quale è il significato geometrico dei parametri $a$, $b$ e $c$?
        > $a$ dà la concavità (verso l'alto se $a > 0$, verso il basso se $a < 0$) e l'apertura: più $\lvert a \rvert$ è grande, più la parabola è stretta. $c$ è l'ordinata del punto $(0,\ c)$ di intersezione con l'asse $y$; $b$, insieme ad $a$, fissa la posizione dell'asse $x = -\dfrac{b}{2a}$ (se $b = 0$ l'asse è l'asse $y$).
    * Come posso verificare se un punto appartiene ad una parabola?
        > Si sostituiscono le coordinate del punto nell'equazione: il punto appartiene alla parabola se si ottiene un'uguaglianza vera, $y_P = a x_P^2 + b x_P + c$.
    * Come si determinano vertice, fuoco, asse di simmetria e direttrice di una parabola?
        > Con le formule: $V\left(-\dfrac{b}{2a},\ -\dfrac{\Delta}{4a}\right)$, $F\left(-\dfrac{b}{2a},\ \dfrac{1 - \Delta}{4a}\right)$, asse $x = -\dfrac{b}{2a}$, direttrice $y = -\dfrac{1 + \Delta}{4a}$. L'ordinata del vertice si trova anche sostituendo $x_V$ nell'equazione.
    * Il vertice appartiene alla parabola? Il fuoco?
        > Il vertice sì: è il punto della parabola che sta sull'asse di simmetria. Il fuoco no: si trova sull'asse, all'interno della concavità.
1. Quante condizioni devo avere per poter conoscere l'equazione di una parabola?
    > Tre condizioni indipendenti, perché bisogna determinare i tre coefficienti $a$, $b$, $c$.
    * Come posso sfruttare la conoscenza del passaggio della parabola per un punto?
        > Si sostituiscono le coordinate del punto nell'equazione: $y_P = a x_P^2 + b x_P + c$ è un'equazione in $a$, $b$, $c$ (una condizione).
    * Come posso sfruttare la conoscenza del vertice (coordinate $x$ e $y$)?
        > Dà due condizioni: $-\dfrac{b}{2a} = x_V$ e il passaggio per $V$, $y_V = a x_V^2 + b x_V + c$. In alternativa si scrive $y = a\,(x - x_V)^2 + y_V$ e resta da trovare solo $a$.
    * Come posso sfruttare la conoscenza del fuoco (coordinate $x$ e $y$)?
        > Dà due condizioni: $-\dfrac{b}{2a} = x_F$ e $\dfrac{1 - \Delta}{4a} = y_F$.
    * Come posso sfruttare la conoscenza dell'equazione della direttrice?
        > Se la direttrice è $y = k$ si ha una condizione: $-\dfrac{1 + \Delta}{4a} = k$.
    * Come posso sfruttare la conoscenza dell'equazione dell'asse di simmetria?
        > Se l'asse è $x = h$ si ha una condizione: $-\dfrac{b}{2a} = h$.
1. Come si studia la posizione reciproca tra un punto e parabola (interno, esterno, appartenente)?
    > Si confronta $y_P$ con il valore $a x_P^2 + b x_P + c$: se sono uguali il punto appartiene; con $a > 0$ è interno se $y_P$ è maggiore, esterno se è minore (per $a < 0$ si invertono le disuguaglianze). Interno vuol dire dalla parte della concavità.
1. Come si studia la posizione reciproca tra retta (escluse le rette parallele all'asse di simmetria) e parabola (esterna, tangente, secante)?
    > Si mette a sistema la retta $y = mx + q$ con la parabola e si ottiene la risolvente $ax^2 + (b - m)\,x + (c - q) = 0$: se $\Delta > 0$ la retta è secante, se $\Delta = 0$ tangente, se $\Delta < 0$ esterna.
    * Quale è la condizione affinché una retta sia tangente a una parabola?
        > Il discriminante dell'equazione risolvente del sistema retta-parabola deve essere nullo: $\Delta = 0$.
    * Come posso cercare la retta tangente ad una parabola passante per un punto?
        > Si scrive il fascio di rette per $P$, $y - y_0 = m\,(x - x_0)$, lo si mette a sistema con la parabola e si impone $\Delta(m) = 0$ sulla risolvente. Le soluzioni in $m$ danno le tangenti: due se $P$ è esterno, una se appartiene alla parabola, nessuna se è interno.

{{< formulario >}}
**Elementi della parabola** $y = ax^2 + bx + c$ ($a \ne 0$)

| Relazione | Formula |
|---|---|
| Discriminante | $\Delta = b^2 - 4ac$ |
| Concavità | $a > 0:\ \text{verso l'alto} \qquad a < 0:\ \text{verso il basso}$ |
| Intersezione con l'asse $y$ | $(0,\ c)$ |
| Vertice (appartiene alla parabola) | $V\left(-\dfrac{b}{2a},\ -\dfrac{\Delta}{4a}\right)$ |
| Fuoco (non appartiene alla parabola) | $F\left(-\dfrac{b}{2a},\ \dfrac{1 - \Delta}{4a}\right)$ |
| Asse di simmetria | $x = -\dfrac{b}{2a}$ |
| Direttrice | $y = -\dfrac{1 + \Delta}{4a}$ |

**Condizioni per determinare $a$, $b$, $c$** (ne servono tre)

| Relazione | Formula |
|---|---|
| Passaggio per il punto $P(x_P, y_P)$ | $y_P = a x_P^2 + b x_P + c$ |
| Vertice $V(x_V, y_V)$ noto (due condizioni) | $-\dfrac{b}{2a} = x_V \qquad y_V = a x_V^2 + b x_V + c$ |
| Vertice noto: forma alternativa | $y = a\,(x - x_V)^2 + y_V$ |
| Fuoco $F(x_F, y_F)$ noto (due condizioni) | $-\dfrac{b}{2a} = x_F \qquad \dfrac{1 - \Delta}{4a} = y_F$ |
| Direttrice $y = k$ nota; asse $x = h$ noto | $-\dfrac{1 + \Delta}{4a} = k \qquad -\dfrac{b}{2a} = h$ |

**Posizioni reciproche**

| Relazione | Formula |
|---|---|
| Punto $P(x_P, y_P)$ con $a > 0$: appartenente, interno, esterno (per $a < 0$ si invertono le disuguaglianze) | $y_P = a x_P^2 + b x_P + c \qquad y_P > a x_P^2 + b x_P + c \qquad y_P < a x_P^2 + b x_P + c$ |
| Retta $y = mx + q$: equazione risolvente del sistema | $ax^2 + (b - m)\,x + (c - q) = 0$ |
| Retta secante, tangente, esterna | $\Delta > 0 \qquad \Delta = 0 \qquad \Delta < 0$ |
| Tangenti per $P(x_0, y_0)$: fascio di rette e condizione di tangenza sulla risolvente | $y - y_0 = m\,(x - x_0) \qquad \Delta(m) = 0$ |
{{< /formulario >}}
