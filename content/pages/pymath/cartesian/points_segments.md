+++
title = 'Punti e segmenti'
description = "Punto medio e distanza tra due punti, con esercizi generati a caso."
date = 2024-09-27T17:56:42+01:00
+++

Ogni punto sul piano cartesiano è determinato dalle sue coordinate, relativamente all'asse delle <em>ascisse</em> $x$ e a quello delle <em>ordinate</em> $y$.

$$ P(x_p, y_p) $$

<h3>Punto medio</h3>

Dati due punti $A$ e $B$, identificati da due set di coordinate $(x_a, y_a)$ e $(x_b, y_b)$, è possibile calcolarne il punto medio $M$, ovver il punto che suddivide il segmento $\overline{AB}$ in due segmenti congruenti $\overline{AM}$ $\overline{MB}$.	
$$ M \left(\dfrac{x_A + x_B}{2}, \: \dfrac{y_A + y_B}{2} \right) $$

<h3>Distanza tra due punti</h3>

Dati due punti $A$ e $B$ è possibile calcolarne la distanza, ovvero la lunghezza del segmento che ha come estremi $A$ e $B$, sfruttando applicando il teorema di Pitagora su sul triangolo avente come cateti le differenze di coordinate sulle ascisse e ordinate dei due punti.

$$ d = \left| \sqrt{(x_A - x_B)^2 + (y_A - y_B)^2} \right| $$

Si può notare come la distanza tra due punti sia indifferentemente calcolata a partire da $A$ o da $B$ e che sarà sempre definita positiva dalla presenza del valore assoluto.	

{{< vecsim type="segment" solution="hide" >}}




[^1]: Sicuramente rettangolo in quanto gli assi $x$ e $y$ sono perpendicolari per definizione.