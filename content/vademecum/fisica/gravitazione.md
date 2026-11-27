+++
title = "Gravitazione universale"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 40
ripasso = ['/vademecum/fisica/dinamica', '/vademecum/fisica/moto-piano', '/vademecum/fisica/lavoro-energia', '/vademecum/matematica/ellisse']
draft = true
+++

1. Quali sono le differenze tra il modello geocentrico e il modello eliocentrico? Quale contributo hanno dato Copernico e Galileo?
1. Cosa affermano le tre leggi di Keplero?
    * Che forma hanno le orbite dei pianeti? Dove si trova il Sole?
    * In quale punto dell'orbita un pianeta è più veloce?
    * Come si usa la terza legge per confrontare i periodi di due pianeti?
1. Cosa afferma la legge di gravitazione universale di Newton?
    * Qual è il valore della costante $G$? Perché è così piccola? Come l'ha misurata Cavendish?
    * Se la distanza tra due corpi raddoppia, come cambia la forza di attrazione?
1. Che relazione c'è tra la legge di gravitazione e il peso di un corpo?
    * Come si ricava l'accelerazione di gravità $g$ sulla superficie di un pianeta?
    * Come varia $g$ con l'altezza?
1. Come si definisce il campo gravitazionale? Com'è fatto quello generato da un corpo sferico?
1. Come si studia il moto di un satellite in orbita circolare?
    * Perché la forza di gravità fa da forza centripeta?
    * Come si ricavano la velocità e il periodo di un satellite?
    * La velocità dipende dalla massa del satellite?
    * Cos'è un satellite geostazionario?
1. Come si ricava la terza legge di Keplero dalla legge di gravitazione?
1. Perché un astronauta in orbita si sente "senza peso"?
1. Quanto vale l'energia potenziale gravitazionale a grande distanza dalla Terra? Perché è negativa?
    * Cos'è la velocità di fuga?
1. Perché $mgh$ è solo un'approssimazione dell'energia potenziale gravitazionale? Quando si può usare?

{{< formulario >}}
**Leggi di Keplero e di Newton**

| Relazione | Formula |
|---|---|
| Seconda legge di Keplero (legge delle aree) | $\dfrac{\Delta A}{\Delta t} = \text{costante}$ |
| Terza legge di Keplero ($a$ semiasse maggiore) | $\dfrac{T^2}{a^3} = \text{costante} \qquad \dfrac{T_1^2}{a_1^3} = \dfrac{T_2^2}{a_2^3}$ |
| Legge di gravitazione universale | $F = G\,\dfrac{m_1\,m_2}{r^2}$ |
| Costante di gravitazione universale | $G = 6{,}67 \cdot 10^{-11}\ \text{N} \cdot \text{m}^2/\text{kg}^2$ |

**Campo gravitazionale**

| Relazione | Formula |
|---|---|
| Campo generato da un corpo sferico di massa $M$ | $\vec g = \dfrac{\vec F}{m} \qquad g = G\,\dfrac{M}{r^2} \quad [\text{N/kg} = \text{m/s}^2]$ |
| Accelerazione di gravità sulla superficie (raggio $R$) | $g_0 = G\,\dfrac{M}{R^2}$ |
| Accelerazione di gravità a quota $h$ | $g = G\,\dfrac{M}{(R + h)^2}$ |
| Dati della Terra | $M_T = 5{,}97 \cdot 10^{24}\ \text{kg} \qquad R_T = 6{,}37 \cdot 10^6\ \text{m} \qquad g_0 = 9{,}81\ \text{m/s}^2$ |

**Satelliti ed energia**

| Relazione | Formula |
|---|---|
| Velocità in orbita circolare di raggio $r$ (non dipende dalla massa del satellite) | $v = \sqrt{\dfrac{G\,M}{r}}$ |
| Periodo e terza legge di Keplero | $T = \dfrac{2\pi r}{v} \qquad \dfrac{T^2}{r^3} = \dfrac{4\pi^2}{G\,M}$ |
| Satellite geostazionario | $T \approx 24\ \text{h} \qquad r \approx 4{,}22 \cdot 10^7\ \text{m}$ (circa $36\,000\ \text{km}$ di quota) |
| Energia potenziale gravitazionale (zero all'infinito) | $U = -G\,\dfrac{M\,m}{r}$ |
| Velocità di fuga | $v_f = \sqrt{\dfrac{2\,G\,M}{R}} \qquad v_{f,\text{Terra}} \approx 11{,}2\ \text{km/s}$ |
| Approssimazione vicino alla superficie ($h \ll R$) | $\Delta U \approx m\,g\,h$ |
{{< /formulario >}}
