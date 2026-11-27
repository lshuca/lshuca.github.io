+++
title = "Corrente elettrica continua"
disciplina = 'fisica'
anno = 5
classi = [5]
weight = 30
ripasso = ['/vademecum/fisica/potenziale', '/vademecum/fisica/lavoro-energia', '/strumenti/circuiti']
+++

1. Come si definisce l'intensità di corrente? Qual è la sua unità di misura?
    * Qual è il verso convenzionale della corrente? In che verso si muovono gli elettroni?
    * Cosa significa che la corrente è continua?
1. Cos'è un generatore di tensione? Cos'è la forza elettromotrice?
    * Che differenza c'è tra forza elettromotrice e tensione ai capi del generatore? Cos'è la resistenza interna?
1. Cos'è un circuito elettrico? Che differenza c'è tra circuito aperto e chiuso? Cos'è un cortocircuito?
1. Cosa afferma la prima legge di Ohm? Come è fatto il grafico tensione-corrente di un conduttore ohmico?
1. Cosa afferma la seconda legge di Ohm?
    * Da cosa dipende la resistenza di un filo? Cos'è la resistività?
    * Come varia la resistività con la temperatura? Cosa sono i superconduttori?
1. Come si calcola la resistenza equivalente di resistori in serie? E in parallelo?
    * Cosa hanno in comune due resistori in serie? E due in parallelo?
    * La resistenza equivalente di un parallelo è maggiore o minore delle singole resistenze?
    * Come si semplifica un circuito misto passo per passo?
1. Come si inseriscono amperometro e voltmetro in un circuito? Perché?
    * Come dovrebbero essere le resistenze interne di un amperometro e di un voltmetro ideali?
1. Cosa affermano le leggi di Kirchhoff dei nodi e delle maglie? Quale principio di conservazione esprime ciascuna?
1. Cos'è l'effetto Joule? Come si calcola la potenza dissipata da un resistore?
    * Quali sono le tre forme equivalenti della formula della potenza?
    * Come si calcola il costo dell'energia elettrica consumata da un elettrodomestico?
1. Perché gli impianti domestici sono collegati in parallelo? A cosa servono fusibili e interruttori differenziali?
1. Come si carica e si scarica un condensatore in un circuito $RC$? (cenni)

{{< formulario >}}
**Corrente e generatore**

| Relazione | Formula |
|---|---|
| Intensità di corrente | $i = \dfrac{\Delta Q}{\Delta t} \quad [\text{A} = \text{C/s}]$ |
| Tensione ai capi di un generatore reale (f.e.m. $\mathcal{E}$, resistenza interna $r$) | $\Delta V = \mathcal{E} - r\,i$ |

**Leggi di Ohm**

| Relazione | Formula |
|---|---|
| Prima legge di Ohm | $\Delta V = R\,i \quad [\Omega = \text{V/A}]$ |
| Seconda legge di Ohm (filo di lunghezza $\ell$ e sezione $S$) | $R = \rho\,\dfrac{\ell}{S} \quad [\rho] = \Omega \cdot \text{m}$ |
| Resistività e temperatura (metalli, $\alpha$ coefficiente termico) | $\rho = \rho_0\,(1 + \alpha\,\Delta T)$ |

**Circuiti**

| Relazione | Formula |
|---|---|
| Resistori in serie (stessa corrente) | $R_{eq} = R_1 + R_2 + \dots$ |
| Resistori in parallelo (stessa tensione) | $\dfrac{1}{R_{eq}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \dots \qquad R_{eq} = \dfrac{R_1 R_2}{R_1 + R_2}$ (due resistori) |
| Legge dei nodi (conservazione della carica) | $\sum i_{\text{entranti}} = \sum i_{\text{uscenti}}$ |
| Legge delle maglie (conservazione dell'energia) | $\sum \Delta V = 0$ lungo una maglia |
| Costante di tempo di un circuito $RC$ | $\tau = R\,C \quad [\text{s}]$ |

**Potenza ed energia**

| Relazione | Formula |
|---|---|
| Potenza dissipata (effetto Joule) | $P = \Delta V\, i = R\,i^2 = \dfrac{(\Delta V)^2}{R} \quad [\text{W}]$ |
| Energia consumata in un tempo $\Delta t$ | $E = P\,\Delta t \qquad 1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}$ |
| Costo dell'energia | $\text{costo} = E\,[\text{kWh}] \times \text{prezzo}\,[\text{€/kWh}]$ |
{{< /formulario >}}
