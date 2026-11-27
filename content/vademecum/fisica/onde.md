+++
title = "Onde e suono"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 60
ripasso = ['/vademecum/fisica/moto-armonico', '/vademecum/matematica/goniometria', '/strumenti/moto-armonico', '/strumenti/funzioni-goniometriche', '/strumenti/chladni']
draft = true
+++

1. Cos'è un'onda? Cosa trasporta e cosa non trasporta?
    * Perché un'onda meccanica ha bisogno di un mezzo per propagarsi?
1. Che differenza c'è tra onde trasversali e onde longitudinali? Quali esempi conoscete?
1. Quali grandezze caratterizzano un'onda periodica (lunghezza d'onda, periodo, frequenza, ampiezza)?
    * Qual è la relazione tra velocità di propagazione, lunghezza d'onda e frequenza?
    * Cosa cambia quando un'onda passa da un mezzo a un altro?
1. Come si scrive l'equazione di un'onda armonica? Che differenza c'è tra il grafico in funzione della posizione e quello in funzione del tempo?
1. Cosa afferma il principio di sovrapposizione?
    * Quando l'interferenza è costruttiva? Quando è distruttiva?
1. Cosa sono la riflessione, la rifrazione e la diffrazione di un'onda?
1. Cosa sono le onde stazionarie? Cosa sono nodi e ventri?
    * Quali frequenze può emettere una corda fissata agli estremi?
1. Cos'è il suono? Che tipo di onda è? Si propaga nel vuoto?
    * Quanto vale circa la velocità del suono nell'aria? Perché è maggiore nei solidi?
1. Quali sono le caratteristiche del suono (altezza, intensità, timbro)? A quale grandezza fisica corrisponde ciascuna?
    * Quali frequenze percepisce l'orecchio umano? Cosa sono infrasuoni e ultrasuoni?
1. Come si definisce l'intensità di un'onda sonora? Cos'è il livello di intensità in decibel?
    * Se l'intensità diventa dieci volte maggiore, di quanto aumenta il livello sonoro?
1. Cos'è l'eco? Come si usa per misurare una distanza?
1. Cos'è l'effetto Doppler? Perché la sirena di un'ambulanza sembra cambiare tono quando passa?

{{< formulario >}}
**Grandezze di un'onda periodica**

| Relazione | Formula |
|---|---|
| Frequenza e periodo | $f = \dfrac{1}{T} \quad [\text{Hz}]$ |
| Velocità di propagazione (passando da un mezzo a un altro $f$ resta uguale, cambiano $v$ e $\lambda$) | $v = \dfrac{\lambda}{T} = \lambda\,f$ |
| Onda armonica che si propaga nel verso positivo dell'asse $x$ | $y(x, t) = A\cos\!\left(\dfrac{2\pi}{\lambda}\,x - \dfrac{2\pi}{T}\,t\right)$ |
| Interferenza di due sorgenti in fase (differenza di cammino $\Delta d$, $n$ intero) | costruttiva: $\Delta d = n\,\lambda \qquad$ distruttiva: $\Delta d = \left(n + \dfrac{1}{2}\right)\lambda$ |
| Onde stazionarie in una corda di lunghezza $L$ fissata agli estremi ($n = 1, 2, 3, \dots$) | $\lambda_n = \dfrac{2L}{n} \qquad f_n = n\,\dfrac{v}{2L}$ |

**Suono**

| Relazione | Formula |
|---|---|
| Velocità del suono nell'aria (a $20\ ^\circ\text{C}$) | $v \approx 343\ \text{m/s}$ |
| Frequenze udibili | $20\ \text{Hz} \le f \le 20\ \text{kHz}$ |
| Intensità (potenza per unità di superficie); sorgente puntiforme | $I = \dfrac{P}{S} \quad [\text{W/m}^2] \qquad I = \dfrac{P}{4\pi r^2}$ |
| Livello di intensità sonora | $L = 10\,\log_{10}\dfrac{I}{I_0} \quad [\text{dB}] \qquad I_0 = 10^{-12}\ \text{W/m}^2$ |
| Intensità dieci volte maggiore | $I' = 10\,I \implies L' = L + 10\ \text{dB}$ |
| Distanza dall'ostacolo con l'eco (tempo di andata e ritorno $\Delta t$) | $d = \dfrac{v\,\Delta t}{2}$ |
| Effetto Doppler (segni superiori se sorgente e osservatore si avvicinano) | $f' = f\,\dfrac{v \pm v_{\text{oss}}}{v \mp v_{\text{sorg}}}$ |
{{< /formulario >}}
