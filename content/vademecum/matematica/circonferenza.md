+++
title = "Circonferenza"
disciplina = 'matematica'
anno = 3
classi = [3]
weight = 50
ripasso = ['/vademecum/matematica/punti-segmenti', '/vademecum/matematica/rette', '/vademecum/matematica/sistemi', '/vademecum/matematica/equazioni-secondo-grado', '/pages/pymath/cartesian/circonferenza/circ_intro']
+++

1. Come si definisce la circonferenza come luogo geometrico?
    > È il luogo dei punti del piano che hanno distanza $r$ (il raggio) da un punto fisso $C$ (il centro).
1. Qual è l'equazione della circonferenza di centro $C(x_0, y_0)$ e raggio $r$?
    > $(x - x_0)^2 + (y - y_0)^2 = r^2$.
    * Come si ricava dalla formula della distanza tra due punti?
        > Un punto $P(x, y)$ sta sulla circonferenza se $\overline{PC} = r$, cioè $\sqrt{(x - x_0)^2 + (y - y_0)^2} = r$; elevando al quadrato si ottiene l'equazione.
    * Come si passa all'equazione $x^2 + y^2 + ax + by + c = 0$?
        > Si sviluppano i quadrati e si porta tutto al primo membro: si ottiene $a = -2x_0$, $b = -2y_0$, $c = x_0^2 + y_0^2 - r^2$.
    * Come si ricavano centro e raggio dai coefficienti $a$, $b$ e $c$?
        > $C\left(-\dfrac{a}{2},\ -\dfrac{b}{2}\right)$ e $r = \sqrt{\dfrac{a^2}{4} + \dfrac{b^2}{4} - c}$.
    * Quando un'equazione di quel tipo non rappresenta una circonferenza?
        > Quando $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c < 0$: il raggio non sarebbe un numero reale e nessun punto soddisfa l'equazione. Se la quantità vale $0$ la circonferenza si riduce al solo punto $C$.
1. Come si riconosce un'equazione di secondo grado in $x$ e $y$ che rappresenta una circonferenza?
    > Non deve comparire il termine in $xy$, i coefficienti di $x^2$ e $y^2$ devono essere uguali (dividendo per essi si riportano a $1$) e deve valere la condizione di realtà $\dfrac{a^2}{4} + \dfrac{b^2}{4} - c > 0$.
    * Perché nell'equazione non può comparire il termine $xy$ e i coefficienti di $x^2$ e $y^2$ devono essere uguali?
        > Perché sviluppando $(x - x_0)^2 + (y - y_0)^2 = r^2$ si ottengono sempre $x^2$ e $y^2$ con lo stesso coefficiente e nessun prodotto $xy$; le altre equazioni di secondo grado rappresentano curve diverse (ad esempio ellissi).
1. Come cambia l'equazione nei casi particolari (centro nell'origine, centro su un asse, circonferenza passante per l'origine)?
    > Centro nell'origine: $x^2 + y^2 = r^2$; centro sull'asse $y$: $a = 0$; centro sull'asse $x$: $b = 0$; passante per l'origine: $c = 0$.
1. Come si verifica se un punto appartiene a una circonferenza? Come si stabilisce se è interno o esterno?
    > Si calcola la distanza $\overline{PC}$ e la si confronta con il raggio: se $\overline{PC} = r$ il punto appartiene, se $\overline{PC} < r$ è interno, se $\overline{PC} > r$ è esterno. Per l'appartenenza basta anche sostituire le coordinate nell'equazione.
1. Quante condizioni servono per determinare l'equazione di una circonferenza?
    > Tre condizioni indipendenti, perché i coefficienti da determinare sono tre: $a$, $b$, $c$ (oppure $x_0$, $y_0$, $r$).
    * Come si trova la circonferenza passante per tre punti?
        > Si sostituiscono le coordinate dei tre punti (non allineati) in $x^2 + y^2 + ax + by + c = 0$ e si risolve il sistema di tre equazioni nelle incognite $a$, $b$, $c$.
    * Come si trova la circonferenza di centro noto passante per un punto?
        > Il raggio è la distanza tra il centro e il punto, $r = \overline{PC}$; poi si scrive $(x - x_0)^2 + (y - y_0)^2 = r^2$.
    * Come si trova la circonferenza di cui è noto un diametro?
        > Il centro è il punto medio del diametro $AB$ e il raggio è metà della sua lunghezza, $r = \dfrac{\overline{AB}}{2}$.
    * Come si trova la circonferenza di centro noto tangente a una retta?
        > Il raggio è la distanza del centro dalla retta, $r = d(C, s)$, calcolata con la formula della distanza punto-retta.
1. Come si studia la posizione reciproca tra retta e circonferenza (esterna, tangente, secante)?
    > Si confronta la distanza $d$ del centro dalla retta con il raggio, oppure si studia il discriminante della risolvente del sistema: secante se $d < r$ ($\Delta > 0$), tangente se $d = r$ ($\Delta = 0$), esterna se $d > r$ ($\Delta < 0$).
    * Come si usa la distanza del centro dalla retta?
        > Si calcola $d = \dfrac{\lvert p x_0 + q y_0 + k \rvert}{\sqrt{p^2 + q^2}}$ e la si confronta con $r$: $d < r$ secante, $d = r$ tangente, $d > r$ esterna.
    * Come si usa il discriminante del sistema retta-circonferenza?
        > Si ricava $y$ (o $x$) dall'equazione della retta e lo si sostituisce in quella della circonferenza, ottenendo un'equazione di secondo grado: $\Delta > 0$ secante, $\Delta = 0$ tangente, $\Delta < 0$ esterna.
1. Come si trovano i punti di intersezione tra una retta e una circonferenza?
    > Si risolve il sistema retta-circonferenza per sostituzione: le soluzioni dell'equazione risolvente, sostituite nell'equazione della retta, danno le coordinate dei punti di intersezione.
1. Come si trovano le rette tangenti a una circonferenza passanti per un punto?
    > Si scrive il fascio di rette per $P$, $y - y_P = m\,(x - x_P)$, e si impone la tangenza con $d(C, \text{retta}) = r$ oppure con $\Delta = 0$, ricavando $m$. Se si trova un solo valore di $m$ con $P$ esterno, la seconda tangente è la retta verticale $x = x_P$, che non fa parte del fascio.
    * Quante sono se il punto è esterno? Se appartiene alla circonferenza? Se è interno?
        > Se il punto è esterno le tangenti sono due, se appartiene alla circonferenza una, se è interno nessuna.
    * Come si trova più rapidamente la tangente in un punto della circonferenza, usando il raggio?
        > La tangente in $P$ è perpendicolare al raggio $CP$: si calcola $m_{CP}$, si prende $m_t = -\dfrac{1}{m_{CP}}$ e si scrive la retta per $P$ con quel coefficiente angolare.
1. Come si studia la posizione reciproca di due circonferenze?
    > Si confronta la distanza $d$ tra i centri con la somma e la differenza dei raggi: le circonferenze possono essere esterne, tangenti (esternamente o internamente), secanti, oppure una interna all'altra.
    * Come si confronta la distanza tra i centri con la somma e la differenza dei raggi?
        > Con $r_1 > r_2$: esterne se $d > r_1 + r_2$, tangenti esternamente se $d = r_1 + r_2$, secanti se $r_1 - r_2 < d < r_1 + r_2$, tangenti internamente se $d = r_1 - r_2$, una interna all'altra se $d < r_1 - r_2$.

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
