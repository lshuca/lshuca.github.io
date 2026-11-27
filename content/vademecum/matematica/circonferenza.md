+++
title = "Circonferenza"
disciplina = 'matematica'
anno = 3
classi = [3, 4]
weight = 50
ripasso = ['/vademecum/matematica/punti-segmenti', '/vademecum/matematica/rette', '/vademecum/matematica/sistemi', '/vademecum/matematica/equazioni-secondo-grado', '/pages/pymath/cartesian/circonferenza/circ_intro']
+++

1. Come si definisce la circonferenza come luogo geometrico?
1. Qual è l'equazione della circonferenza di centro $C(x_0, y_0)$ e raggio $r$?
    * Come si ricava dalla formula della distanza tra due punti?
    * Come si passa all'equazione $x^2 + y^2 + ax + by + c = 0$?
    * Come si ricavano centro e raggio dai coefficienti $a$, $b$ e $c$?
    * Quando un'equazione di quel tipo non rappresenta una circonferenza?
1. Come si riconosce un'equazione di secondo grado in $x$ e $y$ che rappresenta una circonferenza?
    * Perché nell'equazione non può comparire il termine $xy$ e i coefficienti di $x^2$ e $y^2$ devono essere uguali?
1. Come cambia l'equazione nei casi particolari (centro nell'origine, centro su un asse, circonferenza passante per l'origine)?
1. Come si verifica se un punto appartiene a una circonferenza? Come si stabilisce se è interno o esterno?
1. Quante condizioni servono per determinare l'equazione di una circonferenza?
    * Come si trova la circonferenza passante per tre punti?
    * Come si trova la circonferenza di centro noto passante per un punto?
    * Come si trova la circonferenza di cui è noto un diametro?
    * Come si trova la circonferenza di centro noto tangente a una retta?
1. Come si studia la posizione reciproca tra retta e circonferenza (esterna, tangente, secante)?
    * Come si usa la distanza del centro dalla retta?
    * Come si usa il discriminante del sistema retta-circonferenza?
1. Come si trovano i punti di intersezione tra una retta e una circonferenza?
1. Come si trovano le rette tangenti a una circonferenza passanti per un punto?
    * Quante sono se il punto è esterno? Se appartiene alla circonferenza? Se è interno?
    * Come si trova più rapidamente la tangente in un punto della circonferenza, usando il raggio?
1. Come si studia la posizione reciproca di due circonferenze?
    * Come si confronta la distanza tra i centri con la somma e la differenza dei raggi?

{{< formulario >}}
**Equazione**

| Relazione | Formula |
|---|---|
| Luogo dei punti a distanza $r$ dal centro $C(x_0, y_0)$ | $(x - x_0)^2 + (y - y_0)^2 = r^2$ |
| Forma generale | $x^2 + y^2 + ax + by + c = 0$ |
| Centro e raggio dai coefficienti | $C\left(-\dfrac{a}{2},\ -\dfrac{b}{2}\right) \qquad r = \sqrt{\dfrac{a^2}{4} + \dfrac{b^2}{4} - c}$ |
| Condizione di realtà (se vale $= 0$ la circonferenza si riduce al punto $C$) | $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$ |
| Centro nell'origine | $x^2 + y^2 = r^2$ |
| Centro sull'asse $y$; centro sull'asse $x$; passante per l'origine | $a = 0 \qquad b = 0 \qquad c = 0$ |

**Punti e condizioni**

| Relazione | Formula |
|---|---|
| Distanza tra due punti | $\overline{AB} = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ |
| Punto $P$ appartenente, interno, esterno | $\overline{PC} = r \qquad \overline{PC} < r \qquad \overline{PC} > r$ |
| Diametro $AB$ noto: centro nel punto medio | $C\left(\dfrac{x_A + x_B}{2},\ \dfrac{y_A + y_B}{2}\right) \qquad r = \dfrac{\overline{AB}}{2}$ |

**Retta e circonferenza** (retta $s$: $px + qy + k = 0$)

| Relazione | Formula |
|---|---|
| Distanza del centro dalla retta | $d = \dfrac{\lvert p x_0 + q y_0 + k \rvert}{\sqrt{p^2 + q^2}}$ |
| Retta secante, tangente, esterna (distanza o discriminante della risolvente) | $d < r,\ \Delta > 0 \qquad d = r,\ \Delta = 0 \qquad d > r,\ \Delta < 0$ |
| Centro noto, tangente alla retta $s$ | $r = d(C, s)$ |
| Tangente in $P$ della circonferenza: perpendicolare al raggio $CP$ | $m_{CP} = \dfrac{y_P - y_0}{x_P - x_0} \qquad m_t = -\dfrac{1}{m_{CP}}$ |
| Numero di tangenti da $P$ esterno, appartenente, interno | $2 \qquad 1 \qquad 0$ |

**Due circonferenze** ($d$ distanza tra i centri, $r_1 > r_2$)

| Relazione | Formula |
|---|---|
| Esterne, tangenti esternamente, secanti | $d > r_1 + r_2 \qquad d = r_1 + r_2 \qquad r_1 - r_2 < d < r_1 + r_2$ |
| Tangenti internamente, una interna all'altra (concentriche se $d = 0$) | $d = r_1 - r_2 \qquad d < r_1 - r_2$ |
{{< /formulario >}}
