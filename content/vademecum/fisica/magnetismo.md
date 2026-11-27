+++
title = "Campo magnetico"
disciplina = 'fisica'
anno = 5
classi = [5]
weight = 40
ripasso = ['/vademecum/fisica/elettrostatica', '/vademecum/fisica/corrente', '/vademecum/fisica/moto-piano', '/pages/pyphysics/vectors/vec_product_scalar', '/pages/pyphysics/electromagnetism/bfield_intro', '/strumenti/forza-lorentz', '/strumenti/carica-campo-magnetico']
+++

1. Quali sono le proprietà dei magneti? Cosa sono le linee del campo magnetico?
    > Un magnete attira il ferro e ha due poli, nord e sud: poli uguali si respingono, opposti si attraggono. Le linee del campo magnetico sono tangenti al campo (indicano come si orienta l'ago di una bussola), escono dal polo nord, entrano nel sud e sono sempre chiuse.
    * Perché non si può separare il polo nord dal polo sud di un magnete?
        > Spezzando un magnete si ottengono due magneti completi, ciascuno con un nord e un sud: non esistono poli magnetici isolati (monopoli).
    * Quali differenze ci sono con il campo elettrico?
        > Le cariche elettriche esistono isolate e le linee del campo elettrico partono e finiscono sulle cariche; le linee magnetiche invece sono chiuse. Inoltre la forza magnetica agisce solo su cariche in movimento.
    * Com'è fatto il campo magnetico terrestre? Come funziona una bussola?
        > Somiglia al campo di una grande calamita, con il polo sud magnetico vicino al Polo Nord geografico. L'ago della bussola è un piccolo magnete libero di ruotare: si allinea alle linee del campo e il suo polo nord indica il nord geografico.
1. Cosa mostrano le esperienze di Oersted, Faraday e Ampère?
    > Oersted: un filo percorso da corrente devia un ago magnetico, quindi le correnti generano campi magnetici. Faraday: un magnete esercita una forza su un filo percorso da corrente. Ampère: due fili percorsi da corrente si attraggono o si respingono.
1. Quanto vale la forza su un filo percorso da corrente in un campo magnetico? Come si trova il verso?
    > $F = i\,\ell\,B\sin\alpha$, perpendicolare sia al filo sia a $\vec B$. Il verso si trova con la regola della mano destra: pollice nel verso della corrente, altre dita lungo $\vec B$, la forza esce dal palmo.
    * Quando la forza è massima? Quando è nulla?
        > È massima quando il filo è perpendicolare a $\vec B$ ($\alpha = 90^\circ$) ed è nulla quando il filo è parallelo a $\vec B$.
    * Come si definisce l'intensità del campo magnetico? Qual è la sua unità di misura?
        > È la forza per unità di corrente e di lunghezza su un filo perpendicolare al campo: $B = \dfrac{F}{i\,\ell}$. Si misura in tesla, $1\ \text{T} = 1\ \text{N}/(\text{A} \cdot \text{m})$.
1. Quanto vale il campo generato da un filo rettilineo? Com'è fatto e come se ne trova il verso?
    > $B = \dfrac{\mu_0\,i}{2\pi r}$: le linee sono circonferenze concentriche al filo in piani perpendicolari a esso. Il verso si trova con la mano destra: pollice nel verso della corrente, le dita chiuse indicano il verso delle linee.
1. Quanto vale la forza tra due fili paralleli percorsi da corrente? Quando si attraggono e quando si respingono?
    > $F = \dfrac{\mu_0}{2\pi}\,\dfrac{i_1\,i_2}{d}\,\ell$: i fili si attraggono se le correnti sono concordi, si respingono se sono discordi.
    * Come si usa questa forza per definire l'ampere?
        > Storicamente $1\ \text{A}$ è la corrente che, in due fili paralleli nel vuoto a $1\ \text{m}$ di distanza, produce una forza di $2 \cdot 10^{-7}\ \text{N}$ per ogni metro di filo.
1. Quanto vale il campo al centro di una spira? E all'interno di un solenoide?
    > Al centro di una spira $B = \dfrac{\mu_0\,i}{2R}$; all'interno di un solenoide il campo è uniforme e vale $B = \mu_0\,\dfrac{N}{\ell}\,i$.
    * Perché un solenoide si comporta come una calamita?
        > Le linee del suo campo sono come quelle di una barra magnetica: un'estremità fa da polo nord e l'altra da polo sud. Con un nucleo di ferro diventa un elettromagnete.
1. Come funziona un motore elettrico a corrente continua? Qual è il momento torcente su una spira?
    > Una spira percorsa da corrente in un campo magnetico subisce forze opposte sui due lati, che formano una coppia e la fanno ruotare; un commutatore inverte la corrente a ogni mezzo giro, così la rotazione continua. Il momento torcente è $M = N\,i\,S\,B\sin\theta$.
1. Come si definisce la forza di Lorentz su una carica in moto?
    > È la forza che un campo magnetico esercita su una carica in moto: $\vec F = q\,\vec v \times \vec B$, di modulo $F = \lvert q \rvert\,v\,B\sin\alpha$, perpendicolare sia a $\vec v$ sia a $\vec B$.
    * Come si trovano direzione e verso della forza con la regola della mano destra? Cosa cambia per una carica negativa?
        > Pollice lungo $\vec v$, altre dita lungo $\vec B$: per una carica positiva la forza esce dal palmo. Per una carica negativa la forza ha verso opposto.
    * Perché la forza di Lorentz non compie lavoro?
        > Perché è sempre perpendicolare alla velocità, cioè allo spostamento: cambia la direzione della velocità ma non il suo modulo, quindi l'energia cinetica resta costante.
1. Come si muove una carica in un campo magnetico uniforme?
    > Se $\vec v$ è parallela a $\vec B$ non c'è forza e il moto è rettilineo uniforme; se è perpendicolare il moto è circolare uniforme; negli altri casi la traiettoria è un'elica.
    * Perché, se la velocità è perpendicolare al campo, il moto è circolare uniforme?
        > La forza ha modulo costante ed è sempre perpendicolare alla velocità: fa da forza centripeta.
    * Come si ricavano raggio e periodo dell'orbita?
        > Uguagliando la forza di Lorentz alla forza centripeta, $\lvert q \rvert v B = m v^2/r$, si ottiene $r = \dfrac{m\,v}{\lvert q \rvert\,B}$; il periodo $T = \dfrac{2\pi m}{\lvert q \rvert\,B}$ non dipende dalla velocità.
    * Cosa succede se la velocità non è perpendicolare al campo?
        > La componente della velocità parallela a $\vec B$ resta invariata, quella perpendicolare fa girare la carica: la traiettoria è un'elica attorno alle linee di campo.
1. Quali applicazioni sfruttano il moto delle cariche in un campo magnetico (spettrometro di massa, ciclotrone, aurore polari)?
    > Nello spettrometro di massa ioni con la stessa velocità percorrono semicirconferenze di raggio proporzionale alla massa, e si separano (per esempio gli isotopi). Nel ciclotrone le particelle girano nel campo e vengono accelerate a ogni mezzo giro, sfruttando il fatto che il periodo non dipende dalla velocità. Nelle aurore le particelle del vento solare spiraleggiano lungo le linee del campo terrestre fino ai poli ed eccitano gli atomi dell'atmosfera.
1. Cosa affermano il teorema di Gauss per il campo magnetico e il teorema di Ampère (circuitazione)?
    > Teorema di Gauss: il flusso di $\vec B$ attraverso qualsiasi superficie chiusa è nullo, $\Phi_B = 0$, perché le linee sono chiuse e non esistono monopoli. Teorema di Ampère: la circuitazione di $\vec B$ lungo una linea chiusa è $\mu_0$ per la somma delle correnti concatenate.
1. Come si comportano i materiali in un campo magnetico (sostanze ferromagnetiche, paramagnetiche, diamagnetiche)?
    > Le sostanze ferromagnetiche (ferro, nichel, cobalto) sono attratte fortemente, si magnetizzano molto e possono restare magnetizzate; le paramagnetiche (alluminio, platino) sono attratte debolmente; le diamagnetiche (acqua, rame, bismuto) sono respinte debolmente.

{{< formulario >}}
**Forze magnetiche**

| Relazione | Formula |
|---|---|
| Forza su un filo di lunghezza $\ell$ ($\alpha$ tra filo e $\vec B$) | $F = i\,\ell\,B\sin\alpha$ |
| Intensità del campo magnetico (filo perpendicolare a $\vec B$) | $B = \dfrac{F}{i\,\ell} \quad [\text{T} = \text{N}/(\text{A} \cdot \text{m})]$ |
| Forza di Lorentz ($\alpha$ tra $\vec v$ e $\vec B$) | $\vec F = q\,\vec v \times \vec B \qquad F = \lvert q \rvert\,v\,B\sin\alpha$ |
| Momento torcente su una spira ($N$ spire di area $S$, $\theta$ tra normale e $\vec B$) | $M = N\,i\,S\,B\sin\theta$ |

**Campi generati da correnti**

| Relazione | Formula |
|---|---|
| Permeabilità magnetica del vuoto | $\mu_0 = 4\pi \cdot 10^{-7}\ \text{T} \cdot \text{m/A}$ |
| Filo rettilineo a distanza $r$ (legge di Biot-Savart) | $B = \dfrac{\mu_0\,i}{2\pi r}$ |
| Forza tra due fili paralleli di lunghezza $\ell$ a distanza $d$ (attrattiva se le correnti sono concordi) | $F = \dfrac{\mu_0}{2\pi}\,\dfrac{i_1\,i_2}{d}\,\ell$ |
| Centro di una spira di raggio $R$ | $B = \dfrac{\mu_0\,i}{2R}$ |
| Interno di un solenoide ($N$ spire, lunghezza $\ell$) | $B = \mu_0\,\dfrac{N}{\ell}\,i$ |

**Moto di una carica in un campo uniforme ($\vec v \perp \vec B$)**

| Relazione | Formula |
|---|---|
| Raggio dell'orbita | $r = \dfrac{m\,v}{\lvert q \rvert\,B}$ |
| Periodo (non dipende dalla velocità) | $T = \dfrac{2\pi m}{\lvert q \rvert\,B}$ |

**Teoremi del campo magnetico**

| Relazione | Formula |
|---|---|
| Teorema di Gauss (superficie chiusa) | $\Phi_B = 0$ |
| Teorema di Ampère (circuitazione lungo una linea chiusa) | $\Gamma(\vec B) = \mu_0 \sum i_{\text{concatenate}}$ |
{{< /formulario >}}
