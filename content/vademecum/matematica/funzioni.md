+++
title = "Funzioni"
disciplina = 'matematica'
anno = 4
classi = [4]
weight = 10
ripasso = ['/vademecum/matematica/disequazioni', '/vademecum/matematica/sistemi', '/vademecum/matematica/rette', '/vademecum/matematica/parabola', '/pages/pymath/algebra/absval_graph']
+++

1. Cos'è una funzione reale di variabile reale? Cosa sono dominio, codominio e immagine?
    > È una legge che associa a ogni $x$ di un insieme $D \subseteq \mathbb{R}$ uno e un solo numero reale $y = f(x)$. Il dominio $D$ è l'insieme delle $x$ per cui $f$ è definita, il codominio è l'insieme in cui la funzione prende valori, l'immagine è l'insieme dei valori effettivamente assunti.
    * Come si riconosce dal grafico se una curva è il grafico di una funzione?
        > Con la prova della retta verticale: ogni retta verticale deve intersecare la curva al massimo in un punto.
1. Come si classificano le funzioni (algebriche e trascendenti, razionali e irrazionali, intere e fratte)?
    > Sono algebriche se contengono solo operazioni algebriche (radici comprese), trascendenti se contengono esponenziali, logaritmi o funzioni goniometriche. Un'algebrica è razionale se la $x$ non compare sotto radice, irrazionale altrimenti; intera se la $x$ non compare al denominatore, fratta altrimenti.
1. Come si determina il dominio di una funzione?
    > Si parte da $\mathbb{R}$ e si escludono i valori per cui qualche operazione non ha senso: si scrivono le condizioni di esistenza e si risolve il sistema che le mette insieme.
    * Quali condizioni impongono denominatori, radici di indice pari e logaritmi?
        > Denominatore diverso da zero, $B(x) \ne 0$; radicando di una radice di indice pari non negativo, $A(x) \ge 0$; argomento del logaritmo positivo, $A(x) > 0$.
    * Perché le radici di indice dispari non pongono condizioni?
        > Perché la radice di indice dispari esiste per ogni numero reale, anche negativo: ad esempio $\sqrt[3]{-8} = -2$.
1. Come si trovano le intersezioni con gli assi cartesiani?
    > Con l'asse $y$ si pone $x = 0$ e si calcola $f(0)$; con l'asse $x$ si risolve l'equazione $f(x) = 0$.
    * Quante intersezioni con l'asse $y$ può avere al massimo una funzione? Perché?
        > Al massimo una, il punto $(0,\ f(0))$, e solo se $0 \in D$: a ogni $x$, quindi anche a $x = 0$, corrisponde un solo valore $y$.
1. Come si studia il segno di una funzione e come si riporta sul grafico?
    > Si risolve la disequazione $f(x) > 0$ (per una frazione con la tabella dei segni di numeratore e denominatore). Sul grafico si escludono le zone in cui la curva non può stare: sopra l'asse $x$ dove $f(x) < 0$, sotto dove $f(x) > 0$.
1. Quando una funzione è pari? Quando è dispari? Come si vede dal grafico?
    > È pari se $f(-x) = f(x)$, e il grafico è simmetrico rispetto all'asse $y$ (es. $y = x^2$); è dispari se $f(-x) = -f(x)$, e il grafico è simmetrico rispetto all'origine (es. $y = x^3$).
    * Come si verifica algebricamente la parità di una funzione?
        > Si controlla che il dominio sia simmetrico rispetto a $0$, si calcola $f(-x)$ e lo si confronta con $f(x)$ e con $-f(x)$; se non coincide con nessuno dei due, la funzione non è né pari né dispari.
1. Quando una funzione è crescente o decrescente in un intervallo? Cosa significa che è monotona?
    > È crescente in $I$ se per $x_1 < x_2$ si ha $f(x_1) < f(x_2)$, decrescente se $f(x_1) > f(x_2)$. È monotona in $I$ se in tutto $I$ è sempre crescente o sempre decrescente.
1. Quando una funzione è iniettiva, suriettiva, biettiva?
    > Iniettiva se a $x$ diverse corrispondono $y$ diverse; suriettiva se ogni elemento del codominio è immagine di almeno una $x$; biettiva se è sia iniettiva sia suriettiva.
    * Quando una funzione è invertibile? Come si ottiene il grafico della funzione inversa?
        > È invertibile se è biettiva (ad esempio se è strettamente monotona e si prende come codominio l'immagine). Il grafico di $f^{-1}$ è il simmetrico di quello di $f$ rispetto alla bisettrice $y = x$.
1. Cos'è una funzione periodica? Quali esempi conoscete?
    > È una funzione che si ripete uguale a intervalli regolari, $f(x + T) = f(x)$; il più piccolo $T > 0$ è il periodo. Esempi: $\sin x$ e $\cos x$ (periodo $2\pi$), $\tan x$ (periodo $\pi$).
1. Cos'è una funzione composta? Perché in generale $f(g(x)) \ne g(f(x))$?
    > È $g(f(x))$: si applica prima $f$ e poi $g$ al risultato. L'ordine conta: con $f(x) = x + 1$ e $g(x) = x^2$ si ha $g(f(x)) = (x + 1)^2$, mentre $f(g(x)) = x^2 + 1$.
1. Come si disegna il grafico di una funzione definita a tratti? E di una funzione con valore assoluto?
    > A tratti: si disegna ogni espressione solo nel suo intervallo, curando gli estremi (pallino pieno o vuoto). Con il valore assoluto: si disegna $y = f(x)$ e si ribaltano sopra l'asse $x$ le parti che stanno sotto, oppure si riscrive la funzione a tratti.
1. Come cambia il grafico di $y = f(x)$ con le trasformazioni geometriche?
    > Traslazioni e simmetrie spostano o ribaltano il grafico senza deformarlo: partendo dal grafico noto di $y = f(x)$ si ottiene quello della funzione trasformata senza rifare lo studio.
    * Come si ottengono i grafici di $y = f(x) + k$, $y = f(x - h)$, $y = -f(x)$, $y = f(-x)$, $y = |f(x)|$?
        > $f(x) + k$: traslazione verticale di $k$ (in su se $k > 0$); $f(x - h)$: traslazione orizzontale di $h$ (a destra se $h > 0$); $-f(x)$: simmetria rispetto all'asse $x$; $f(-x)$: simmetria rispetto all'asse $y$; $\lvert f(x) \rvert$: le parti sotto l'asse $x$ si ribaltano sopra.
1. Quali informazioni si possono leggere dal grafico di una funzione (dominio, immagine, zeri, segno, monotonia, simmetrie)?
    > Dominio e immagine sono le proiezioni del grafico sugli assi $x$ e $y$; gli zeri sono le intersezioni con l'asse $x$; il segno si legge da dove la curva sta sopra o sotto l'asse $x$; la monotonia da dove sale o scende; le simmetrie rispetto all'asse $y$ o all'origine.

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
