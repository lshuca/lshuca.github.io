+++
title = 'Scomposizione di un vettore'
description = "Componenti di un vettore lungo due direzioni e lungo gli assi cartesiani."
date = 2024-02-01T17:44:20+01:00
+++

La scomposizione di un vettore è, in un certo senso, l'operazione inversa della somma: l'obiettivo della scomposizione è infatti quello di trovare due vettori tali che, ognuno con una sua direzione sommati, possano risultare il vettore di partenza.

Dato un vettore $\vec d$ e due rette $s$ e $r$ non parallele, vogliamo ottenere le componenti $\vec d_s$ e $\vec d_r$ tali che:

$$ \vec d = \vec d_s + \vec d_r $$

Graficamente possiamo facilmente notare che le componenti $\vec d_s$ e $\vec d_r$ rappresentano le proiezioni del vettore $\vec d$ rispettivamente sulle rette $s$ e $r$.

Finora non abbiamo, in nessun modo, posto alcuna condizione sull'angolo tra le due rette: è infatti possibile scomporre un vettore lungo due direzioni generiche.

Molto spesso è utile proiettare un vettore su due rette perpendicolari tra loro: l'esempio più evidente è il caso delle rette $x$ e $y$ costituenti il piano cartesiano.

Dato un vettore $\vec a$ che unisce l'origine $O$ e il punto $A$ possiamo facilmente definirne le componenti $\vec a_x$ e $\vec a_y$ come i vettori proiettati rispettivamente su $x$ e $y$.

Possiamo, altrettanto facilmente, ricavare il modulo del vettore $||\vec a||$ sfruttando il teorema di Pitagora (i triangoli $\overset{\triangle}{OAA_x}$ e $\overset{\triangle}{OAA_y}$ sono infatti rettangoli per definizione).

$$ ||\vec a|| = \sqrt{ OA_x ^ 2 + OA_y ^ 2} = \sqrt{ || \vec a_x || ^ 2 + || \vec a_y || ^ 2}$$

Lo strumento in calce permette di visualizzare immediatamente le componenti $x$ e $y$ di un generico vettore $\vec a$ generato casualmente: le linee tratteggiate sono le proiezioni del punto $A$ sugli assi.

{{< vecsim type="scomp" >}}