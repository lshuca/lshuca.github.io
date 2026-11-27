+++
title = "Lavoro ed energia"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 20
ripasso = ['/vademecum/fisica/dinamica', '/vademecum/fisica/forze-equilibrio', '/pages/pyphysics/vectors/vec_product_scalar']
+++

1. Come si definisce il lavoro di una forza costante? Qual è la sua unità di misura?
    * Come si calcola il lavoro quando forza e spostamento formano un angolo $\alpha$?
    * Quando il lavoro è positivo, negativo o nullo?
    * Perché la forza centripeta non compie lavoro?
1. Come si calcola il lavoro dal grafico forza-spostamento?
    * Quanto vale il lavoro della forza elastica?
1. Come si definisce la potenza? Qual è la sua unità di misura?
    * Cos'è il kilowattora? È un'unità di potenza o di energia?
1. Cos'è l'energia cinetica? Cosa afferma il teorema dell'energia cinetica?
    * Se la velocità di un corpo raddoppia, come cambia la sua energia cinetica?
1. Cosa sono le forze conservative? Quali forze non lo sono?
    * Perché il lavoro della forza peso non dipende dal percorso?
1. Come si definisce l'energia potenziale gravitazionale? E quella elastica?
    * Perché per l'energia potenziale gravitazionale conta solo la scelta del livello di riferimento?
1. Cosa afferma il principio di conservazione dell'energia meccanica? Quando vale?
    * Come si usa per trovare la velocità di un corpo in caduta o alla base di uno scivolo?
1. Cosa succede all'energia meccanica in presenza di attrito?
    * Come si calcola l'energia dissipata dall'attrito?
1. Come si imposta un problema con la conservazione dell'energia?
    * Come si scelgono lo stato iniziale e lo stato finale?
    * Quando conviene usare l'energia invece del secondo principio della dinamica?
1. Cosa afferma il principio di conservazione dell'energia in generale? In quali forme si può trasformare l'energia?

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
