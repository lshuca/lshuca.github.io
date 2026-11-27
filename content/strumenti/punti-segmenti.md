+++
title = 'Punto medio e distanza tra due punti'
description = 'Due punti a caso nel piano: calcola punto medio e lunghezza del segmento.'
disciplina = 'matematica'
weight = 10
teoria = ['/pages/pymath/cartesian/points_segments']
+++

Dati due punti $A(x_A;\, y_A)$ e $B(x_B;\, y_B)$:

$$M\left(\dfrac{x_A + x_B}{2};\ \dfrac{y_A + y_B}{2}\right) \qquad \overline{AB} = \sqrt{(x_A - x_B)^2 + (y_A - y_B)^2}$$

{{< vecsim type="segment" solution="hide" >}}

La soluzione mostra anche il triangolo rettangolo che ha $\overline{AB}$ come ipotenusa: i suoi cateti sono le differenze delle coordinate, ed è da qui che nasce la formula della distanza.

<h2>Da provare</h2>

1. Calcola punto medio e distanza, poi controlla con *Mostra soluzione*.
2. Quando il punto medio ha coordinate intere?
3. Scambiando $A$ e $B$ cambia qualcosa nei risultati?
