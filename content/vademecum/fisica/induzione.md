+++
title = "Induzione elettromagnetica"
disciplina = 'fisica'
anno = 5
classi = [5]
weight = 50
ripasso = ['/vademecum/fisica/magnetismo', '/vademecum/fisica/corrente', '/vademecum/fisica/moto-armonico', '/pages/pyphysics/electromagnetism/bfield_intro', '/strumenti/forza-lorentz', '/strumenti/funzioni-goniometriche']
draft = true
+++

1. Cos'è il flusso del campo magnetico attraverso una superficie? Qual è la sua unità di misura?
    * Da cosa dipende? Quando è massimo? Quando è nullo?
1. Quali esperimenti mostrano la produzione di corrente indotta (magnete che entra in una bobina, circuito che si muove)?
1. In quali modi si può far variare il flusso attraverso un circuito?
1. Cosa afferma la legge di Faraday-Neumann?
    * Perché conta la rapidità con cui varia il flusso e non il valore del flusso?
    * Come si calcola la corrente indotta conoscendo la resistenza del circuito?
1. Cosa afferma la legge di Lenz? Qual è il suo significato fisico?
    * Che legame ha con la conservazione dell'energia?
    * Come si trova il verso della corrente indotta?
1. Come si calcola la forza elettromotrice indotta in una sbarretta che scorre su due binari in un campo magnetico?
1. Cosa sono le correnti parassite? In quali applicazioni si sfruttano e in quali si cerca di ridurle?
1. Cos'è l'autoinduzione? Cos'è l'induttanza di un solenoide? (cenni)
1. Come funziona un alternatore? Perché produce una tensione sinusoidale?
    * Cosa sono il valore massimo e il valore efficace di una tensione alternata?
    * Quanto valgono tensione efficace e frequenza della rete domestica in Italia?
1. Come funziona un trasformatore?
    * Che relazione c'è tra il rapporto delle tensioni e il numero di spire?
    * Perché non funziona in corrente continua?
    * Perché l'energia elettrica si trasporta ad alta tensione?

{{< formulario >}}
**Flusso e legge di Faraday-Neumann-Lenz**

| Relazione | Formula |
|---|---|
| Flusso del campo magnetico ($\theta$ tra $\vec B$ e la normale) | $\Phi_B = B\,S\cos\theta \quad [\text{Wb} = \text{T} \cdot \text{m}^2]$ |
| Legge di Faraday-Neumann-Lenz ($N$ spire) | $\mathcal{E} = -N\,\dfrac{\Delta\Phi_B}{\Delta t}$ |
| Corrente indotta in un circuito di resistenza $R$ | $i = \dfrac{\lvert \mathcal{E} \rvert}{R}$ |
| Sbarretta di lunghezza $\ell$ che scorre con velocità $v$ perpendicolare a $\vec B$ | $\lvert \mathcal{E} \rvert = B\,\ell\,v$ |

**Autoinduzione**

| Relazione | Formula |
|---|---|
| Induttanza di un solenoide ($N$ spire, sezione $S$, lunghezza $\ell$) | $L = \mu_0\,\dfrac{N^2 S}{\ell} \quad [\text{H}] \qquad \mu_0 = 4\pi \cdot 10^{-7}\ \text{T} \cdot \text{m/A}$ |
| Forza elettromotrice autoindotta | $\mathcal{E} = -L\,\dfrac{\Delta i}{\Delta t}$ |

**Corrente alternata e trasformatore**

| Relazione | Formula |
|---|---|
| Alternatore ($N$ spire di area $S$ che ruotano con velocità angolare $\omega$) | $\mathcal{E}(t) = \mathcal{E}_0 \sin(\omega t) \qquad \mathcal{E}_0 = N\,B\,S\,\omega$ |
| Valori efficaci | $V_{\text{eff}} = \dfrac{V_0}{\sqrt{2}} \qquad i_{\text{eff}} = \dfrac{i_0}{\sqrt{2}}$ |
| Rete domestica in Italia | $V_{\text{eff}} = 230\ \text{V} \qquad V_0 \approx 325\ \text{V} \qquad f = 50\ \text{Hz}$ |
| Trasformatore ideale | $\dfrac{V_2}{V_1} = \dfrac{N_2}{N_1} = \dfrac{i_1}{i_2}$ |
| Potenza dissipata nella linea di resistenza $R$ (trasporto di potenza $P$ a tensione $V$) | $P_{\text{diss}} = R\,i^2 = R\,\dfrac{P^2}{V^2}$ |
{{< /formulario >}}
