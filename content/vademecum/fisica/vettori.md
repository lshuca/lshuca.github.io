+++
title = "Calcolo vettoriale"
disciplina = 'fisica'
anno = 3
classi = [3]
weight = 30
ripasso = ['/pages/pyphysics/vectors/intro_vec', '/pages/pyphysics/vectors/vec_unit', '/pages/pyphysics/vectors/vec_scomp', '/pages/pyphysics/vectors/gen_vec_sum', '/pages/pyphysics/vectors/gen_vec_sub', '/pages/pyphysics/vectors/vec_cartesian']
+++

1. Qual è la differenza tra una grandezza scalare e una grandezza vettoriale?
    > Una grandezza scalare è descritta da un numero con la sua unità di misura (massa, tempo, temperatura). Una grandezza vettoriale ha bisogno anche di una direzione e di un verso (spostamento, velocità, forza).
1. Come si rappresenta graficamente un vettore?
    > Con una freccia: la lunghezza, in scala, rappresenta il modulo, la retta su cui giace la direzione, la punta il verso. Si indica con una lettera con la freccia sopra, $\vec v$.
1. Qual è il significato di modulo, direzione e verso?
    > Il modulo è l'intensità (un numero positivo con l'unità di misura), la direzione è la retta lungo cui agisce il vettore, il verso indica quale dei due sensi di percorrenza della retta.
1. Come si esegue la somma e la differenza tra due vettori?
    > Graficamente con il metodo punta-coda o la regola del parallelogramma, analiticamente sommando (o sottraendo) le componenti. La differenza $\vec a - \vec b$ è la somma di $\vec a$ con l'opposto $-\vec b$.
    * Come si applica il metodo punta-coda e la regola del parallelogramma per la somma grafica?
        > Punta-coda: si applica la coda di $\vec b$ sulla punta di $\vec a$; la somma va dalla coda di $\vec a$ alla punta di $\vec b$. Parallelogramma: si applicano i due vettori nello stesso punto e si completa il parallelogramma; la somma è la diagonale che parte da quel punto.
    * Come si esegue la somma e la differenza in modo analitico, utilizzando le componenti cartesiane?
        > Si sommano (o sottraggono) separatamente le componenti: $\vec a + \vec b = (a_x + b_x)\,\hat\imath + (a_y + b_y)\,\hat\jmath$.
1. Come si scompone un vettore lungo due assi cartesiani ortogonali?
    > Si proietta la punta del vettore sui due assi: si ottengono i vettori componenti $\vec v_x$ e $\vec v_y$, la cui somma è $\vec v$. Se $\theta$ è l'angolo con l'asse $x$: $v_x = v\cos\theta$, $v_y = v\sin\theta$.
1. Come si ricava il modulo delle componenti?
    > Con la trigonometria, $v_x = v\cos\theta$ e $v_y = v\sin\theta$. Viceversa, dalle componenti si ricava il modulo con il teorema di Pitagora, $v = \sqrt{v_x^2 + v_y^2}$.
1. Cosa sono i versori ($\hat{i}$, $\hat{j}$) e a cosa servono?
    > Sono vettori di modulo 1 diretti come gli assi $x$ e $y$. Servono a scrivere un vettore tramite le sue componenti: $\vec v = v_x\,\hat\imath + v_y\,\hat\jmath$.

{{< formulario >}}
**Componenti e modulo**

| Relazione | Formula |
|---|---|
| Vettore in componenti cartesiane | $\vec v = v_x \, \hat\imath + v_y \, \hat\jmath$ |
| Componenti dati modulo e angolo con l'asse $x$ | $v_x = v \cos\theta \qquad v_y = v \sin\theta$ |
| Modulo dalle componenti (teorema di Pitagora) | $v = \sqrt{v_x^2 + v_y^2}$ |
| Angolo con l'asse $x$ | $\tan\theta = \dfrac{v_y}{v_x}$ |
| Versore di un vettore | $\hat v = \dfrac{\vec v}{v} \qquad \Vert \hat v \Vert = 1$ |

**Operazioni**

| Relazione | Formula |
|---|---|
| Somma per componenti | $\vec a + \vec b = (a_x + b_x)\,\hat\imath + (a_y + b_y)\,\hat\jmath$ |
| Differenza per componenti | $\vec a - \vec b = (a_x - b_x)\,\hat\imath + (a_y - b_y)\,\hat\jmath$ |
| Vettore opposto | $-\vec b = -b_x\,\hat\imath - b_y\,\hat\jmath$ |
| Prodotto per uno scalare $k$ | $k\vec v = k v_x\,\hat\imath + k v_y\,\hat\jmath \qquad \Vert k\vec v \Vert = \lvert k \rvert \, v$ |
| Modulo della somma (vettori che formano un angolo $\alpha$) | $s = \sqrt{a^2 + b^2 + 2ab\cos\alpha}$ |
{{< /formulario >}}
