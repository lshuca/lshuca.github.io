+++
title = "Potenziale elettrico e condensatori"
disciplina = 'fisica'
anno = 5
classi = [5]
weight = 20
ripasso = ['/vademecum/fisica/elettrostatica', '/vademecum/fisica/lavoro-energia', '/pages/pyphysics/electromagnetism/efield_piano', '/strumenti/campo-elettrico']
+++

1. Perché la forza elettrica è conservativa? Come si definisce l'energia potenziale elettrica di due cariche?
    > Perché il suo lavoro dipende solo dalla posizione iniziale e finale e non dal percorso, come per la forza di gravità. L'energia potenziale di due cariche, posta nulla all'infinito, è $U = k\,\dfrac{q_1\,q_2}{r}$.
    * Quando l'energia potenziale è positiva? Quando è negativa?
        > È positiva se le cariche sono concordi (si respingono), negativa se sono discordi (si attraggono).
1. Come si definisce il potenziale elettrico? Qual è la sua unità di misura?
    > È l'energia potenziale per unità di carica di prova: $V = U/q$. Si misura in volt, $1\ \text{V} = 1\ \text{J/C}$.
    * Quanto vale il potenziale generato da una carica puntiforme? E da più cariche?
        > Per una carica puntiforme $V = k\,\dfrac{Q}{r}$, con il segno di $Q$; per più cariche si sommano algebricamente i potenziali, $V = V_1 + V_2 + \dots$
    * Perché il potenziale è una grandezza scalare? Che vantaggio comporta?
        > Perché deriva da un'energia, che è uno scalare: per più cariche si sommano numeri con il loro segno invece di vettori, il che è molto più semplice.
1. Cos'è la differenza di potenziale? Che relazione c'è con il lavoro compiuto dalla forza elettrica?
    > È la differenza tra i potenziali di due punti, $\Delta V = V_B - V_A$. Il lavoro della forza elettrica su una carica $q$ da $A$ a $B$ è $W_{A \to B} = q\,(V_A - V_B) = -q\,\Delta V$.
    * Come si muove spontaneamente una carica positiva? E una negativa?
        > Una carica positiva si sposta spontaneamente verso potenziali minori (nel verso del campo), una negativa verso potenziali maggiori; in entrambi i casi la sua energia potenziale diminuisce.
    * Cos'è l'elettronvolt?
        > È l'energia acquistata da un elettrone accelerato da una differenza di potenziale di $1\ \text{V}$: $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$.
1. Cosa sono le superfici equipotenziali? Come sono orientate rispetto alle linee di campo?
    > Sono superfici i cui punti hanno tutti lo stesso potenziale; in ogni punto sono perpendicolari alle linee di campo (sfere concentriche per una carica puntiforme, piani paralleli in un campo uniforme).
    * Quanto lavoro si compie spostando una carica su una superficie equipotenziale?
        > Nessuno: $\Delta V = 0$, quindi $W = 0$.
1. Che relazione c'è tra campo elettrico e differenza di potenziale in un campo uniforme?
    > $E = \dfrac{\Delta V}{d}$, dove $d$ è la distanza misurata lungo le linee di campo; il campo punta verso i potenziali decrescenti.
    * Perché il campo elettrico si può misurare anche in $\text{V/m}$?
        > Da $E = \Delta V / d$ il campo risulta in volt al metro, e $1\ \text{V/m} = 1\ \text{N/C}$.
1. Come si usa la conservazione dell'energia per una carica accelerata da una differenza di potenziale?
    > Il lavoro della forza elettrica diventa energia cinetica: per una carica che parte da ferma $\dfrac{1}{2}\,m\,v^2 = \lvert q \rvert\,\lvert \Delta V \rvert$, da cui si ricava la velocità.
1. Perché un conduttore in equilibrio è equipotenziale? Perché le cariche si accumulano sulle punte?
    > Al suo interno il campo è nullo, quindi spostare una carica tra due punti qualsiasi non richiede lavoro: tutti i punti hanno lo stesso potenziale. Sulle punte, dove la superficie è più curva, la densità di carica e il campo sono più intensi (potere delle punte, usato nel parafulmine).
1. Cos'è un condensatore? Come si definisce la sua capacità? Qual è la sua unità di misura?
    > È un sistema di due conduttori (armature) separati da un isolante, con cariche $+Q$ e $-Q$. La capacità è $C = Q/\Delta V$ e si misura in farad, $1\ \text{F} = 1\ \text{C/V}$.
    * Da cosa dipende la capacità di un condensatore piano?
        > Dall'area $S$ delle armature, dalla loro distanza $d$ e dal materiale interposto: $C = \varepsilon_0\,\varepsilon_r\,\dfrac{S}{d}$.
    * Quanto vale il campo elettrico tra le armature?
        > È uniforme e vale $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{\Delta V}{d}$.
    * Cosa succede alla capacità se tra le armature si inserisce un dielettrico?
        > La capacità aumenta di un fattore $\varepsilon_r$, la costante dielettrica relativa del materiale.
1. Quanta energia immagazzina un condensatore carico?
    > $U = \dfrac{1}{2}\,C\,(\Delta V)^2 = \dfrac{1}{2}\,Q\,\Delta V$: è il lavoro fatto per caricarlo, immagazzinato nel campo elettrico tra le armature.
1. Come si calcola la capacità equivalente di condensatori in serie? E in parallelo?
    > In parallelo (stessa tensione) le capacità si sommano, $C_{eq} = C_1 + C_2 + \dots$; in serie (stessa carica) si sommano i reciproci, $\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots$, e la capacità equivalente è minore della più piccola.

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
