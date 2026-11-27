+++
title = "Campo magnetico"
disciplina = 'fisica'
anno = 5
classi = [5]
weight = 40
ripasso = ['/vademecum/fisica/elettrostatica', '/vademecum/fisica/corrente', '/vademecum/fisica/moto-piano', '/pages/pyphysics/vectors/vec_product_scalar', '/pages/pyphysics/electromagnetism/bfield_intro', '/strumenti/forza-lorentz', '/strumenti/carica-campo-magnetico']
+++

1. Quali sono le proprietà dei magneti? Cosa sono le linee del campo magnetico?
    * Perché non si può separare il polo nord dal polo sud di un magnete?
    * Quali differenze ci sono con il campo elettrico?
    * Com'è fatto il campo magnetico terrestre? Come funziona una bussola?
1. Cosa mostrano le esperienze di Oersted, Faraday e Ampère?
1. Quanto vale la forza su un filo percorso da corrente in un campo magnetico? Come si trova il verso?
    * Quando la forza è massima? Quando è nulla?
    * Come si definisce l'intensità del campo magnetico? Qual è la sua unità di misura?
1. Quanto vale il campo generato da un filo rettilineo? Com'è fatto e come se ne trova il verso?
1. Quanto vale la forza tra due fili paralleli percorsi da corrente? Quando si attraggono e quando si respingono?
    * Come si usa questa forza per definire l'ampere?
1. Quanto vale il campo al centro di una spira? E all'interno di un solenoide?
    * Perché un solenoide si comporta come una calamita?
1. Come funziona un motore elettrico a corrente continua? Qual è il momento torcente su una spira?
1. Come si definisce la forza di Lorentz su una carica in moto?
    * Come si trovano direzione e verso della forza con la regola della mano destra? Cosa cambia per una carica negativa?
    * Perché la forza di Lorentz non compie lavoro?
1. Come si muove una carica in un campo magnetico uniforme?
    * Perché, se la velocità è perpendicolare al campo, il moto è circolare uniforme?
    * Come si ricavano raggio e periodo dell'orbita?
    * Cosa succede se la velocità non è perpendicolare al campo?
1. Quali applicazioni sfruttano il moto delle cariche in un campo magnetico (spettrometro di massa, ciclotrone, aurore polari)?
1. Cosa affermano il teorema di Gauss per il campo magnetico e il teorema di Ampère (circuitazione)?
1. Come si comportano i materiali in un campo magnetico (sostanze ferromagnetiche, paramagnetiche, diamagnetiche)?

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
