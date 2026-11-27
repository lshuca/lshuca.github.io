+++
aliases = ['/pages/pymath/cartesian/rette_intro/', '/pages/pymath/cartesian/rette/']
title = 'Rette'
description = "Forma implicita ed esplicita, coefficiente angolare e termine noto."
date = 2024-09-29T17:56:42+01:00
+++

Una retta è definita come il luogo geometrico dei punti allineati lungo una specifica direzione.

In geometria analitica significa poter definire l'insieme dei punti che rispettano una determinata condizione che ne lega le coordinate, nel caso del piano cartesiano allora $y$ a $x$, rispettivamente ordinata e ascissa generiche.

<h2>Forma implicita</h2>

La forma implicita della retta è rappresentata e determinata da tre parametri $a$, $b$ e $c$.

$$ ax + by + c = 0 $$

<h2>Forma esplicita</h2>

La forma esplicita della retta permette di ricavare immediatamente il valore della coordinata $y$ (variabile dipendente) in funzione della $x$ (variabile indipendente).

$$ y = mx + q $$

Nel caso della forma esplicita sono di immediato riconoscimento i parametri $m$ e $q$, tuttavia le rette parallele all'asse $y$ non possono essere rappresentate in questa forma.

<h3>Termine noto</h3>

Il termine noto o quota $q$ rappresenta la coordinata $y$ che la retta assume nel punto di ascissa $0$. Questa informazione è utile per poter ricavare immediatamente un'informazione geometrica del punto $(0, y_p)$ appartenente alla retta.

{{< grafico dati="retta" />}}

<h3>Coefficiente angolare</h3>

Il coefficiente angolare $m$ è un parametro associato alla pendenza della retta studiata. Maggiore è $m$ maggiore sarà il divario, date due rette $r$ e $s$, tra le coordinate $y$ a parità di $x$.

Spostando il punto $P$ si vede come cambia la pendenza della retta passante per l'origine e per $P$, confrontata con la bisettrice $y = x$ (cioè $m = 1$).

{{< grafico dati="retta-origine" />}}