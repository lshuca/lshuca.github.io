+++
title = "Potenziale elettrico e condensatori"
disciplina = 'fisica'
anno = 5
classi = [5]
weight = 20
ripasso = ['/vademecum/fisica/elettrostatica', '/vademecum/fisica/lavoro-energia', '/pages/pyphysics/electromagnetism/efield_piano', '/strumenti/campo-elettrico']
+++

1. Perché la forza elettrica è conservativa? Come si definisce l'energia potenziale elettrica di due cariche?
    * Quando l'energia potenziale è positiva? Quando è negativa?
1. Come si definisce il potenziale elettrico? Qual è la sua unità di misura?
    * Quanto vale il potenziale generato da una carica puntiforme? E da più cariche?
    * Perché il potenziale è una grandezza scalare? Che vantaggio comporta?
1. Cos'è la differenza di potenziale? Che relazione c'è con il lavoro compiuto dalla forza elettrica?
    * Come si muove spontaneamente una carica positiva? E una negativa?
    * Cos'è l'elettronvolt?
1. Cosa sono le superfici equipotenziali? Come sono orientate rispetto alle linee di campo?
    * Quanto lavoro si compie spostando una carica su una superficie equipotenziale?
1. Che relazione c'è tra campo elettrico e differenza di potenziale in un campo uniforme?
    * Perché il campo elettrico si può misurare anche in $\text{V/m}$?
1. Come si usa la conservazione dell'energia per una carica accelerata da una differenza di potenziale?
1. Perché un conduttore in equilibrio è equipotenziale? Perché le cariche si accumulano sulle punte?
1. Cos'è un condensatore? Come si definisce la sua capacità? Qual è la sua unità di misura?
    * Da cosa dipende la capacità di un condensatore piano?
    * Quanto vale il campo elettrico tra le armature?
    * Cosa succede alla capacità se tra le armature si inserisce un dielettrico?
1. Quanta energia immagazzina un condensatore carico?
1. Come si calcola la capacità equivalente di condensatori in serie? E in parallelo?

{{< formulario >}}
**Energia potenziale e potenziale elettrico**

| Relazione | Formula |
|---|---|
| Energia potenziale di due cariche (zero all'infinito; positiva se le cariche sono concordi) | $U = k\,\dfrac{q_1\,q_2}{r} \qquad k = 8{,}99 \cdot 10^9\ \text{N} \cdot \text{m}^2/\text{C}^2$ |
| Potenziale elettrico | $V = \dfrac{U}{q} \quad [\text{V} = \text{J/C}]$ |
| Potenziale di una carica puntiforme e di più cariche (somma algebrica) | $V = k\,\dfrac{Q}{r} \qquad V = V_1 + V_2 + \dots$ |
| Lavoro della forza elettrica da $A$ a $B$ | $W_{A \to B} = -\Delta U = q\,(V_A - V_B)$ |
| Elettronvolt | $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$ |

**Campo uniforme e moto delle cariche**

| Relazione | Formula |
|---|---|
| Campo uniforme e differenza di potenziale (distanza $d$ lungo le linee di campo) | $E = \dfrac{\Delta V}{d} \quad [\text{V/m} = \text{N/C}]$ |
| Carica che parte da ferma accelerata da una differenza di potenziale $\Delta V$ | $\dfrac{1}{2}\,m\,v^2 = \lvert q \rvert\,\lvert \Delta V \rvert$ |

**Condensatori**

| Relazione | Formula |
|---|---|
| Capacità | $C = \dfrac{Q}{\Delta V} \quad [\text{F} = \text{C/V}]$ |
| Condensatore piano (armature di area $S$ a distanza $d$) | $C = \varepsilon_0\,\varepsilon_r\,\dfrac{S}{d} \qquad \varepsilon_0 = 8{,}85 \cdot 10^{-12}\ \text{F/m}$ |
| Campo tra le armature (nel vuoto) | $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{Q}{\varepsilon_0\,S} = \dfrac{\Delta V}{d}$ |
| Energia immagazzinata | $U = \dfrac{1}{2}\,C\,(\Delta V)^2 = \dfrac{1}{2}\,Q\,\Delta V = \dfrac{Q^2}{2C}$ |
| Condensatori in parallelo (stessa tensione) | $C_{eq} = C_1 + C_2 + \dots$ |
| Condensatori in serie (stessa carica) | $\dfrac{1}{C_{eq}} = \dfrac{1}{C_1} + \dfrac{1}{C_2} + \dots$ |
{{< /formulario >}}
