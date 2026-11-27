+++
title = "Carica e campo elettrico"
disciplina = 'fisica'
anno = 5
classi = [5]
weight = 10
ripasso = ['/vademecum/fisica/vettori', '/vademecum/fisica/gravitazione', '/pages/pyphysics/vectors/gen_vec_sum', '/pages/pyphysics/electromagnetism/efield_intro', '/pages/pyphysics/electromagnetism/efield_punti', '/pages/pyphysics/electromagnetism/efield_filo', '/pages/pyphysics/electromagnetism/efield_piano', '/pages/pyphysics/electromagnetism/efield_sfera', '/strumenti/campo-elettrico']
+++

1. Cos'è la carica elettrica? Qual è la sua unità di misura?
    * Cosa significa che la carica è quantizzata? Quanto vale la carica elementare?
    * Cosa afferma il principio di conservazione della carica?
1. Come si elettrizza un corpo (strofinio, contatto, induzione)?
    * Che differenza c'è tra conduttori e isolanti?
    * Come funziona un elettroscopio a foglie?
    * Cos'è la polarizzazione di un isolante? Perché un pettine strofinato attira i pezzetti di carta?
1. Cosa afferma la legge di Coulomb?
    * Quanto vale la costante $k$? Che relazione ha con la costante dielettrica del vuoto $\varepsilon_0$?
    * Come cambia la forza in un mezzo diverso dal vuoto?
    * Quali analogie e differenze ci sono con la legge di gravitazione universale?
1. Come si calcola la forza risultante su una carica dovuta a più cariche?
    * Perché bisogna sommare le forze come vettori?
1. Come si definisce il campo elettrico? Qual è la sua unità di misura?
    * Perché il campo non dipende dalla carica di prova?
    * Quanto vale il campo generato da una carica puntiforme?
    * Come si trova il campo generato da più cariche?
1. Cosa sono le linee di campo? Come sono fatte per una carica, un dipolo, due lastre cariche?
    * Perché due linee di campo non si incrociano mai?
    * Come si capisce dalle linee dove il campo è più intenso?
1. Come si muove una carica in un campo elettrico uniforme?
    * Che analogia c'è con il moto di un corpo nel campo gravitazionale?
1. Cos'è il flusso del campo elettrico attraverso una superficie? Da cosa dipende?
1. Cosa afferma il teorema di Gauss?
    * Perché il flusso attraverso una superficie chiusa dipende solo dalle cariche interne?
1. Come si usa il teorema di Gauss per trovare il campo di un filo, di un piano, di una sfera?
    * Come si sceglie la superficie gaussiana?
    * Come varia il campo con la distanza in ciascuno dei tre casi?
1. Come si distribuisce la carica in un conduttore in equilibrio? Quanto vale il campo al suo interno?
    * Cos'è la gabbia di Faraday? Perché in auto si è al sicuro durante un temporale?

{{< formulario >}}
**Carica e legge di Coulomb**

| Relazione | Formula |
|---|---|
| Carica elementare e quantizzazione | $e = 1{,}602 \cdot 10^{-19}\ \text{C} \qquad Q = n\,e$ |
| Legge di Coulomb | $F = k\,\dfrac{\lvert q_1 \rvert\,\lvert q_2 \rvert}{r^2} \quad [\text{N}]$ |
| Costante di Coulomb | $k = \dfrac{1}{4\pi\varepsilon_0} = 8{,}99 \cdot 10^9\ \text{N} \cdot \text{m}^2/\text{C}^2$ |
| Costante dielettrica del vuoto | $\varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \text{C}^2/(\text{N} \cdot \text{m}^2)$ |
| Forza in un mezzo di costante dielettrica relativa $\varepsilon_r$ | $F = \dfrac{F_0}{\varepsilon_r}$ |
| Forza risultante (somma vettoriale) | $\vec F = \vec F_1 + \vec F_2 + \dots$ |

**Campo elettrico**

| Relazione | Formula |
|---|---|
| Definizione (carica di prova $q$) | $\vec E = \dfrac{\vec F}{q} \quad [\text{N/C}]$ |
| Campo di una carica puntiforme | $E = k\,\dfrac{\lvert Q \rvert}{r^2}$ |
| Campo di più cariche | $\vec E = \vec E_1 + \vec E_2 + \dots$ |
| Accelerazione di una carica in un campo uniforme | $a = \dfrac{\lvert q \rvert\,E}{m}$ |

**Flusso e teorema di Gauss**

| Relazione | Formula |
|---|---|
| Flusso attraverso una superficie piana ($\theta$ tra $\vec E$ e la normale) | $\Phi = E\,S\cos\theta \quad [\text{N} \cdot \text{m}^2/\text{C}]$ |
| Teorema di Gauss (superficie chiusa) | $\Phi = \dfrac{Q_{\text{int}}}{\varepsilon_0}$ |
| Filo infinito (densità lineare $\lambda$) | $E = \dfrac{\lambda}{2\pi\varepsilon_0\,r}$ |
| Piano infinito (densità superficiale $\sigma$) | $E = \dfrac{\sigma}{2\varepsilon_0}$ |
| Sfera isolante di raggio $R$ uniformemente carica (fuori; dentro) | $E = k\,\dfrac{Q}{r^2}\ (r \ge R) \qquad E = k\,\dfrac{Q\,r}{R^3}\ (r < R)$ |
| Conduttore in equilibrio | $E_{\text{int}} = 0 \qquad E = \dfrac{\sigma}{\varepsilon_0}$ appena fuori dalla superficie |
{{< /formulario >}}
