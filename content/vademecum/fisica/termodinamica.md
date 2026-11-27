+++
title = "Termodinamica"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 90
ripasso = ['/vademecum/fisica/termologia', '/vademecum/fisica/lavoro-energia', '/vademecum/fisica/fluidi']
draft = true
+++

1. Quali grandezze descrivono lo stato di un gas? Cos'è un gas perfetto?
1. Cosa affermano le leggi di Boyle e di Gay-Lussac?
    * Perché nelle leggi dei gas la temperatura va espressa in kelvin?
    * Come sono fatti i grafici corrispondenti?
1. Cosa afferma l'equazione di stato dei gas perfetti?
    * Cos'è una mole? Quanto vale la costante $R$?
    * Come si ricava lo stato finale di un gas noto lo stato iniziale?
1. Come si interpretano pressione e temperatura nel modello microscopico (teoria cinetica) dei gas?
1. Cos'è l'energia interna di un gas? Da cosa dipende per un gas perfetto?
1. Come si calcola il lavoro compiuto da un gas? Come si legge sul piano $p$-$V$?
    * Quando il lavoro è positivo? Quando è negativo?
    * Quanto vale il lavoro in un ciclo?
1. Cosa afferma il primo principio della termodinamica?
    * Quali convenzioni di segno si usano per calore e lavoro?
    * Perché è una forma del principio di conservazione dell'energia?
1. Come si applica il primo principio alle trasformazioni isoterma, isobara, isocora e adiabatica?
    * Come si rappresentano sul piano $p$-$V$?
    * In quale trasformazione il gas non scambia calore? In quale non compie lavoro? In quale non varia l'energia interna?
1. Cos'è una macchina termica? Come si definisce il suo rendimento?
1. Cosa affermano gli enunciati di Kelvin e di Clausius del secondo principio della termodinamica?
    * Perché non esiste una macchina termica con rendimento $100\%$?
1. Cos'è il ciclo di Carnot? Quanto vale il rendimento di una macchina di Carnot?
1. Come funzionano un frigorifero e una pompa di calore?
1. Cos'è l'entropia? Perché si dice che misura il disordine di un sistema? (cenni)

{{< formulario >}}
**Gas perfetti**

| Relazione | Formula |
|---|---|
| Temperatura assoluta | $T = t + 273{,}15 \quad [\text{K}]$ |
| Legge di Boyle (temperatura costante) | $p\,V = \text{costante} \qquad p_1 V_1 = p_2 V_2$ |
| Leggi di Gay-Lussac (pressione costante; volume costante) | $\dfrac{V}{T} = \text{costante} \qquad \dfrac{p}{T} = \text{costante}$ |
| Equazione di stato ($n$ moli) | $p\,V = n\,R\,T \qquad R = 8{,}31\ \text{J}/(\text{mol} \cdot \text{K})$ |
| Stato iniziale e stato finale (stessa quantità di gas) | $\dfrac{p_1 V_1}{T_1} = \dfrac{p_2 V_2}{T_2}$ |
| Mole e numero di Avogadro | $n = \dfrac{N}{N_A} \qquad N_A = 6{,}022 \cdot 10^{23}\ \text{mol}^{-1}$ |
| Energia cinetica media di una molecola (teoria cinetica) | $\bar K = \dfrac{3}{2}\,k_B\,T \qquad k_B = \dfrac{R}{N_A} = 1{,}38 \cdot 10^{-23}\ \text{J/K}$ |
| Energia interna di un gas perfetto monoatomico (dipende solo da $T$) | $U = \dfrac{3}{2}\,n\,R\,T$ |

**Primo principio**

| Relazione | Formula |
|---|---|
| Lavoro a pressione costante (in generale: area sotto la curva nel piano $p$-$V$) | $W = p\,\Delta V \quad [\text{J}]$ |
| Primo principio ($Q > 0$ assorbito dal gas, $W > 0$ compiuto dal gas) | $\Delta U = Q - W$ |
| Isocora ($V$ costante) | $W = 0 \qquad Q = \Delta U$ |
| Isobara ($p$ costante) | $W = p\,\Delta V \qquad Q = \Delta U + p\,\Delta V$ |
| Isoterma ($T$ costante) | $\Delta U = 0 \qquad Q = W$ |
| Adiabatica (nessuno scambio di calore) | $Q = 0 \qquad \Delta U = -W$ |
| Ciclo (lavoro = area racchiusa) | $\Delta U = 0 \qquad W = Q_{\text{tot}}$ |

**Macchine termiche e secondo principio**

| Relazione | Formula |
|---|---|
| Rendimento ($Q_1$ assorbito dalla sorgente calda, $Q_2$ ceduto alla fredda, in valore assoluto) | $\eta = \dfrac{W}{Q_1} = 1 - \dfrac{Q_2}{Q_1}$ |
| Rendimento di Carnot ($T_1$ sorgente calda, $T_2$ fredda, in kelvin) | $\eta_C = 1 - \dfrac{T_2}{T_1}$ |
| Coefficiente di prestazione di frigorifero e pompa di calore | $\text{COP}_{\text{frigo}} = \dfrac{Q_2}{W} \qquad \text{COP}_{\text{pompa}} = \dfrac{Q_1}{W}$ |
| Variazione di entropia (trasformazione reversibile a $T$ costante) | $\Delta S = \dfrac{Q}{T} \quad [\text{J/K}]$ |
{{< /formulario >}}
