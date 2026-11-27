+++
title = "Calcolo vettoriale"
disciplina = 'fisica'
anno = 3
classi = [3]
weight = 30
ripasso = ['/pages/pyphysics/vectors/intro_vec', '/pages/pyphysics/vectors/vec_unit', '/pages/pyphysics/vectors/vec_scomp', '/pages/pyphysics/vectors/gen_vec_sum', '/pages/pyphysics/vectors/gen_vec_sub', '/pages/pyphysics/vectors/vec_cartesian']
+++

1. Qual è la differenza tra una grandezza scalare e una grandezza vettoriale?
1. Come si rappresenta graficamente un vettore?
1. Qual è il significato di modulo, direzione e verso?
1. Come si esegue la somma e la differenza tra due vettori?
    * Come si applica il metodo punta-coda e la regola del parallelogramma per la somma grafica?
    * Come si esegue la somma e la differenza in modo analitico, utilizzando le componenti cartesiane?
1. Come si scompone un vettore lungo due assi cartesiani ortogonali?
1. Come si ricava il modulo delle componenti?
1. Cosa sono i versori ($\hat{i}$, $\hat{j}$) e a cosa servono?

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
