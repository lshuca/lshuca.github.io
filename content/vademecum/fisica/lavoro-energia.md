+++
title = "Lavoro ed energia"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 30
ripasso = ['/vademecum/fisica/dinamica', '/vademecum/fisica/forze-equilibrio', '/pages/pyphysics/vectors/vec_product_scalar']
+++

1. Come si definisce il lavoro di una forza costante? Qual è la sua unità di misura?
    > È il prodotto scalare tra la forza e lo spostamento: $W = \vec F \cdot \vec s$. Si misura in joule, $1\ \text{J} = 1\ \text{N} \cdot \text{m}$.
    * Come si calcola il lavoro quando forza e spostamento formano un angolo $\alpha$?
        > $W = F\,s\cos\alpha$: conta solo la componente della forza parallela allo spostamento.
    * Quando il lavoro è positivo, negativo o nullo?
        > È positivo se $\alpha < 90^\circ$ (forza motrice), nullo se $\alpha = 90^\circ$ (forza perpendicolare allo spostamento), negativo se $\alpha > 90^\circ$ (forza resistente, come l'attrito).
    * Perché la forza centripeta non compie lavoro?
        > Perché è sempre perpendicolare alla velocità, quindi allo spostamento: $\cos 90^\circ = 0$ e $W = 0$. Infatti nel moto circolare uniforme l'energia cinetica non cambia.
1. Come si calcola il lavoro dal grafico forza-spostamento?
    > Il lavoro è l'area compresa tra il grafico $F$-$s$ e l'asse degli spostamenti (contata negativa se la forza è negativa).
    * Quanto vale il lavoro della forza elastica?
        > Il grafico $F$-$x$ è una retta, l'area è un triangolo (o un trapezio): da $x_i$ a $x_f$ vale $W_e = \dfrac{1}{2}\,k\,x_i^2 - \dfrac{1}{2}\,k\,x_f^2$.
1. Come si definisce la potenza? Qual è la sua unità di misura?
    > È il lavoro compiuto nell'unità di tempo, $P = \dfrac{W}{\Delta t}$, e misura quanto rapidamente si compie lavoro. Si misura in watt, $1\ \text{W} = 1\ \text{J/s}$.
    * Cos'è il kilowattora? È un'unità di potenza o di energia?
        > È un'unità di energia: il lavoro compiuto in un'ora da una potenza di 1 kW, cioè $1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}$.
1. Cos'è l'energia cinetica? Cosa afferma il teorema dell'energia cinetica?
    > È l'energia che un corpo possiede perché è in movimento: $K = \dfrac{1}{2}\,m\,v^2$. Il teorema afferma che il lavoro totale delle forze agenti su un corpo è uguale alla variazione della sua energia cinetica: $W_{\text{tot}} = K_f - K_i$.
    * Se la velocità di un corpo raddoppia, come cambia la sua energia cinetica?
        > Quadruplica, perché $K$ è proporzionale al quadrato della velocità: $(2v)^2 = 4v^2$.
1. Cosa sono le forze conservative? Quali forze non lo sono?
    > Sono forze il cui lavoro dipende solo dalla posizione iniziale e finale e non dal percorso (il lavoro su un percorso chiuso è nullo): la forza peso e la forza elastica. Non sono conservative l'attrito e la resistenza dell'aria.
    * Perché il lavoro della forza peso non dipende dal percorso?
        > Perché il peso è verticale e conta solo lo spostamento verticale: su qualunque percorso il lavoro vale $m\,g\,h$, dove $h$ è il dislivello tra partenza e arrivo.
1. Come si definisce l'energia potenziale gravitazionale? E quella elastica?
    > L'energia potenziale gravitazionale di un corpo a quota $h$ è $U_g = m\,g\,h$; quella elastica di una molla deformata di $x$ è $U_e = \dfrac{1}{2}\,k\,x^2$. Il lavoro della forza conservativa è $W = U_i - U_f$.
    * Perché per l'energia potenziale gravitazionale conta solo la scelta del livello di riferimento?
        > Perché la quota $h$ si misura da un livello scelto a piacere, dove $U_g = 0$; cambiare livello aggiunge a $U_g$ una costante, ma nei calcoli contano solo le differenze $\Delta U$, che non cambiano.
1. Cosa afferma il principio di conservazione dell'energia meccanica? Quando vale?
    > L'energia meccanica $E = K + U$ resta costante: $K_i + U_i = K_f + U_f$. Vale quando lavorano solo forze conservative (niente attrito né resistenza dell'aria).
    * Come si usa per trovare la velocità di un corpo in caduta o alla base di uno scivolo?
        > Si uguaglia l'energia iniziale (tutta potenziale, $m\,g\,h$, se parte da fermo) a quella finale (tutta cinetica, $\dfrac{1}{2}\,m\,v^2$): si ottiene $v = \sqrt{2\,g\,h}$, indipendente dalla massa e dalla forma dello scivolo.
1. Cosa succede all'energia meccanica in presenza di attrito?
    > Diminuisce: l'attrito compie un lavoro negativo e una parte dell'energia meccanica si trasforma in energia interna (calore). Vale $E_f - E_i = W_{\text{attr}} < 0$.
    * Come si calcola l'energia dissipata dall'attrito?
        > È il valore assoluto del lavoro dell'attrito dinamico, $\lvert W_{\text{attr}} \rvert = \mu_d\,F_\perp\,d$, con $d$ distanza percorsa; oppure come differenza $E_i - E_f$.
1. Come si imposta un problema con la conservazione dell'energia?
    > Si scelgono stato iniziale e finale e il livello di riferimento per le quote, si scrivono $K$ e $U$ in ciascuno stato e si impone $K_i + U_i = K_f + U_f$ (aggiungendo il lavoro dell'attrito se c'è), poi si ricava l'incognita.
    * Come si scelgono lo stato iniziale e lo stato finale?
        > Come stato iniziale uno in cui si conoscono tutte le grandezze (ad esempio corpo fermo a quota nota), come stato finale quello in cui compare la grandezza cercata.
    * Quando conviene usare l'energia invece del secondo principio della dinamica?
        > Quando interessano velocità e posizioni ma non il tempo, e soprattutto quando le forze o la traiettoria sono complicate (scivoli curvi, molle): basta conoscere lo stato iniziale e finale.
1. Cosa afferma il principio di conservazione dell'energia in generale? In quali forme si può trasformare l'energia?
    > L'energia totale di un sistema isolato si conserva: non si crea e non si distrugge, ma si trasforma da una forma all'altra. Le forme sono, ad esempio, energia cinetica, potenziale, termica (interna), chimica, elettrica, luminosa, nucleare.

{{< formulario >}}
**Lavoro e potenza**

| Relazione | Formula |
|---|---|
| Lavoro di una forza costante ($\alpha$ tra forza e spostamento) | $W = \vec F \cdot \vec s = F\,s\cos\alpha \quad [\text{J} = \text{N} \cdot \text{m}]$ |
| Segno del lavoro | $W > 0$ se $\alpha < 90^\circ \qquad W = 0$ se $\alpha = 90^\circ \qquad W < 0$ se $\alpha > 90^\circ$ |
| Lavoro dal grafico forza-spostamento | $W = \text{area sottesa al grafico } F\text{-}s$ |
| Lavoro della forza elastica (da allungamento $x_i$ a $x_f$) | $W_e = \dfrac{1}{2}\,k\,x_i^2 - \dfrac{1}{2}\,k\,x_f^2$ |
| Potenza | $P = \dfrac{W}{\Delta t} \quad [\text{W} = \text{J/s}] \qquad P = F\,v$ (forza parallela alla velocità) |
| Kilowattora (unità di energia) | $1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}$ |

**Energia cinetica ed energia potenziale**

| Relazione | Formula |
|---|---|
| Energia cinetica | $K = \dfrac{1}{2}\,m\,v^2$ |
| Teorema dell'energia cinetica | $W_{\text{tot}} = \Delta K = K_f - K_i$ |
| Energia potenziale gravitazionale (quota $h$ dal livello di riferimento) | $U_g = m\,g\,h \qquad g = 9{,}81\ \text{m/s}^2$ |
| Energia potenziale elastica | $U_e = \dfrac{1}{2}\,k\,x^2$ |
| Lavoro di una forza conservativa | $W = -\Delta U = U_i - U_f$ |

**Conservazione dell'energia**

| Relazione | Formula |
|---|---|
| Energia meccanica | $E = K + U$ |
| Conservazione (solo forze conservative) | $K_i + U_i = K_f + U_f$ |
| Velocità dopo una discesa di dislivello $h$ partendo da fermo | $v = \sqrt{2\,g\,h}$ |
| Con attrito: variazione dell'energia meccanica | $E_f - E_i = W_{\text{attr}} < 0 \qquad \lvert W_{\text{attr}} \rvert = \mu_d\,F_\perp\,d$ |
{{< /formulario >}}
