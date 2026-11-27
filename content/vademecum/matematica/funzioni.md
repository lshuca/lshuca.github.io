+++
title = "Funzioni"
disciplina = 'matematica'
anno = 4
classi = [4, 5]
weight = 20
ripasso = ['/vademecum/matematica/disequazioni', '/vademecum/matematica/sistemi', '/vademecum/matematica/rette', '/vademecum/matematica/parabola', '/vademecum/matematica/iperbole', '/pages/pymath/algebra/absval_graph']
+++

1. Cos'è una funzione reale di variabile reale? Cosa sono dominio, codominio e immagine?
    * Come si riconosce dal grafico se una curva è il grafico di una funzione?
1. Come si classificano le funzioni (algebriche e trascendenti, razionali e irrazionali, intere e fratte)?
1. Come si determina il dominio di una funzione?
    * Quali condizioni impongono denominatori, radici di indice pari e logaritmi?
    * Perché le radici di indice dispari non pongono condizioni?
1. Come si trovano le intersezioni con gli assi cartesiani?
    * Quante intersezioni con l'asse $y$ può avere al massimo una funzione? Perché?
1. Come si studia il segno di una funzione e come si riporta sul grafico?
1. Quando una funzione è pari? Quando è dispari? Come si vede dal grafico?
    * Come si verifica algebricamente la parità di una funzione?
1. Quando una funzione è crescente o decrescente in un intervallo? Cosa significa che è monotona?
1. Quando una funzione è iniettiva, suriettiva, biettiva?
    * Quando una funzione è invertibile? Come si ottiene il grafico della funzione inversa?
1. Cos'è una funzione periodica? Quali esempi conoscete?
1. Cos'è una funzione composta? Perché in generale $f(g(x)) \ne g(f(x))$?
1. Come si disegna il grafico di una funzione definita a tratti? E di una funzione con valore assoluto?
1. Come cambia il grafico di $y = f(x)$ con le trasformazioni geometriche?
    * Come si ottengono i grafici di $y = f(x) + k$, $y = f(x - h)$, $y = -f(x)$, $y = f(-x)$, $y = |f(x)|$?
1. Quali informazioni si possono leggere dal grafico di una funzione (dominio, immagine, zeri, segno, monotonia, simmetrie)?

{{< formulario >}}
**Dominio**

| Relazione | Formula |
|---|---|
| Frazione | $\dfrac{A(x)}{B(x)}:\ B(x) \ne 0$ |
| Radice di indice pari | $\sqrt[n]{A(x)},\ n \text{ pari}:\ A(x) \ge 0$ |
| Radice di indice dispari (nessuna condizione aggiuntiva) | $\sqrt[n]{A(x)},\ n \text{ dispari}:\ x \in D_A$ |
| Logaritmo | $\log_a A(x):\ A(x) > 0$ |

**Intersezioni e simmetrie**

| Relazione | Formula |
|---|---|
| Intersezioni con l'asse $y$ (al più una, se $0 \in D$) e con l'asse $x$ | $(0,\ f(0)) \qquad f(x) = 0$ |
| Funzione pari (grafico simmetrico rispetto all'asse $y$) | $f(-x) = f(x) \quad \forall x \in D$ |
| Funzione dispari (grafico simmetrico rispetto all'origine) | $f(-x) = -f(x) \quad \forall x \in D$ |
| Funzione periodica di periodo $T$ | $f(x + T) = f(x)$ |

**Proprietà**

| Relazione | Formula |
|---|---|
| Crescente; decrescente in un intervallo $I$ | $x_1 < x_2 \implies f(x_1) < f(x_2) \qquad x_1 < x_2 \implies f(x_1) > f(x_2)$ |
| Iniettiva | $x_1 \ne x_2 \implies f(x_1) \ne f(x_2)$ |
| Suriettiva su $C$ | $\forall y \in C \ \ \exists\, x \in D : f(x) = y$ |
| Funzione inversa di una biettiva (grafico simmetrico rispetto a $y = x$) | $y = f(x) \iff x = f^{-1}(y)$ |
| Funzione composta (in generale non commutativa) | $(g \circ f)(x) = g(f(x))$ |

**Trasformazioni del grafico di** $y = f(x)$

| Relazione | Formula |
|---|---|
| Traslazione verticale di $k$; orizzontale di $h$ | $y = f(x) + k \qquad y = f(x - h)$ |
| Simmetria rispetto all'asse $x$; rispetto all'asse $y$ | $y = -f(x) \qquad y = f(-x)$ |
| Valore assoluto: le parti sotto l'asse $x$ si ribaltano sopra | $y = \lvert f(x) \rvert$ |
{{< /formulario >}}
