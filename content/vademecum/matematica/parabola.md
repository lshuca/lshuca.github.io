+++
title = "Parabola"
disciplina = 'matematica'
anno = 3
classi = [3]
weight = 40
ripasso = ['/pages/pymath/cartesian/parabola/par_intro', '/pages/pymath/cartesian/parabola/par_dirx', '/pages/pymath/cartesian/parabola/par_eser', '/pages/pymath/cartesian/parabola/par_intersezioni']
+++

1. Qual è l'equazione della parabola con asse di simmetria parallelo all'asse $y$?
    * Quale è il significato geometrico dei parametri $a$, $b$ e $c$?
    * Come posso verificare se un punto appartiene ad una parabola?
    * Come si determinano vertice, fuoco, asse di simmetria e direttrice di una parabola?
    * Il vertice appartiene alla parabola? Il fuoco?
1. Quante condizioni devo avere per poter conoscere l'equazione di una parabola?
    * Come posso sfruttare la conoscenza del passaggio della parabola per un punto?
    * Come posso sfruttare la conoscenza del vertice (coordinate $x$ e $y$)?
    * Come posso sfruttare la conoscenza del fuoco (coordinate $x$ e $y$)?
    * Come posso sfruttare la conoscenza dell'equazione della direttrice?
    * Come posso sfruttare la conoscenza dell'equazione dell'asse di simmetria?
1. Come si studia la posizione reciproca tra un punto e parabola (interno, esterno, appartenente)?
1. Come si studia la posizione reciproca tra retta (escluse le rette parallele all'asse di simmetria) e parabola (esterna, tangente, secante)?
    * Quale è la condizione affinché una retta sia tangente a una parabola?
    * Come posso cercare la retta tangente ad una parabola passante per un punto?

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
