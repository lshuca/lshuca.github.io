+++
title = 'Versori'
description = "Vettori di modulo 1, i versori degli assi e il versore di un vettore qualsiasi."
date = 2024-01-09T15:55:42+01:00
+++

Un vettore è geometricamente rappresentato da un segmento orientato, ovvero un elemento caraterizzato da modulo, direzione e verso.

Il modulo, ovvero la lunghezza del segmento, risulta essere un numero cioè uno scalare. Spesso risulta molto comodo, sfruttando l'operazione di moltiplicazione per uno scalare, ragionare su direzione e verso di un vettore ignorando, momentaneamente, il modulo.

Ricordiamo che un vettore può essere banalmente moltiplicato per uno scalare ricordando che $ \vec v = a \cdot \vec w $, ovvero il vettore $\vec v$ è un vettore il cui modulo è dato da $a$ volte quello di $\vec w$ mentre direzione e verso sono identici.

Sulla base di questa considerazione può essere utile considerare un elemento il cui modulo è $1$ come indicatore delle sole componenti direzione e verso di un vettore.

Il versore, in inglese chiamato *vector unit* (unità vettoriale), altro non è che un vettore il cui modulo è unitario.

Nel piano cartesiano $(x, y)$ sono definiti due versori, la cui direzione e verso sono rispettivamente lungo l'asse orientato $x$ e $y$, tali da poter scomporre facilmente ogni vettore lungo ascisse e ordinate.

* $\hat i$ è il vettore unitario posto nell'origine degli assi e con direzione e verso lungo l'asse orientato $x$;
* $\hat j$ è il vettore unitario posto nell'origine degli assi e con direzione e verso lungo l'asse orientato $y$.

Per questo motivo possiamo definire un vettore tramite i moduli delle sue componenti moltiplicate per il versore dei deu assi privilegiati $x$ e $y$. 

$$ \vec v = v_x \hat i + v_y \hat j $$

In generale è possibile definire il versore, a partire da un generico vettore, semplicemente dividendo il vettore originale per il suo modulo.

$$ \hat v = \frac{\vec v}{|| \vec v ||}$$

Lo strumento in calce permette di visualizzare il versore $\hat v$ (in rosso) costruito a partire dal vettore $\vec v$ (in blu): il versore ha la stessa direzione e lo stesso verso di $\vec v$, ma la sua punta cade sempre sulla circonferenza tratteggiata di raggio $1$.

Il valore esatto delle componenti del versore è affiancato da quello arrotondato alla seconda cifra decimale.

{{< vecsim type="unit" >}}