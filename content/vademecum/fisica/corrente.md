+++
title = "Corrente elettrica continua"
disciplina = 'fisica'
anno = 5
classi = [5]
weight = 30
ripasso = ['/vademecum/fisica/potenziale', '/vademecum/fisica/lavoro-energia', '/strumenti/circuiti']
+++

1. Come si definisce l'intensità di corrente? Qual è la sua unità di misura?
    > È la carica che attraversa una sezione del conduttore nell'unità di tempo: $i = \dfrac{\Delta Q}{\Delta t}$. Si misura in ampere, $1\ \text{A} = 1\ \text{C/s}$.
    * Qual è il verso convenzionale della corrente? In che verso si muovono gli elettroni?
        > Il verso convenzionale è quello in cui si muoverebbero le cariche positive: nel circuito esterno va dal polo positivo al negativo, cioè dal potenziale maggiore al minore. Gli elettroni si muovono in verso opposto.
    * Cosa significa che la corrente è continua?
        > Che la sua intensità e il suo verso restano costanti nel tempo.
1. Cos'è un generatore di tensione? Cos'è la forza elettromotrice?
    > È un dispositivo (pila, batteria) che mantiene una differenza di potenziale ai suoi capi compiendo lavoro sulle cariche. La forza elettromotrice $\mathcal{E}$ è il lavoro fatto dal generatore per unità di carica; si misura in volt.
    * Che differenza c'è tra forza elettromotrice e tensione ai capi del generatore? Cos'è la resistenza interna?
        > La resistenza interna $r$ è la resistenza del generatore stesso, che dissipa una parte dell'energia: la tensione ai capi è $\Delta V = \mathcal{E} - r\,i$ e coincide con la f.e.m. solo se la corrente è nulla.
1. Cos'è un circuito elettrico? Che differenza c'è tra circuito aperto e chiuso? Cos'è un cortocircuito?
    > È un percorso chiuso di conduttori che collega un generatore agli utilizzatori. Se è aperto (interrotto) la corrente non circola, se è chiuso sì. Il cortocircuito è un collegamento dei poli con resistenza quasi nulla: la corrente diventa molto intensa e pericolosa.
1. Cosa afferma la prima legge di Ohm? Come è fatto il grafico tensione-corrente di un conduttore ohmico?
    > In un conduttore ohmico la tensione è direttamente proporzionale alla corrente: $\Delta V = R\,i$. Il grafico tensione-corrente è una retta passante per l'origine, con pendenza $R$.
1. Cosa afferma la seconda legge di Ohm?
    > La resistenza di un filo è proporzionale alla lunghezza e inversamente proporzionale alla sezione: $R = \rho\,\dfrac{\ell}{S}$.
    * Da cosa dipende la resistenza di un filo? Cos'è la resistività?
        > Dalla lunghezza $\ell$, dalla sezione $S$ e dal materiale. La resistività $\rho$ è la caratteristica del materiale (dipende anche dalla temperatura) e si misura in $\Omega \cdot \text{m}$.
    * Come varia la resistività con la temperatura? Cosa sono i superconduttori?
        > Nei metalli cresce con la temperatura, $\rho = \rho_0\,(1 + \alpha\,\Delta T)$. I superconduttori sono materiali la cui resistività si annulla sotto una temperatura critica, molto bassa.
1. Come si calcola la resistenza equivalente di resistori in serie? E in parallelo?
    > In serie le resistenze si sommano, $R_{eq} = R_1 + R_2 + \dots$; in parallelo si sommano i reciproci, $\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$
    * Cosa hanno in comune due resistori in serie? E due in parallelo?
        > In serie sono attraversati dalla stessa corrente (le tensioni si sommano); in parallelo hanno la stessa tensione (le correnti si sommano).
    * La resistenza equivalente di un parallelo è maggiore o minore delle singole resistenze?
        > Minore della più piccola: ogni ramo in più offre alla corrente un percorso in più.
    * Come si semplifica un circuito misto passo per passo?
        > Si individuano i gruppi di resistori chiaramente in serie o in parallelo, si sostituiscono con la loro resistenza equivalente, si ridisegna il circuito e si ripete fino a una sola resistenza; poi si torna indietro per trovare correnti e tensioni.
1. Cosa affermano le leggi di Kirchhoff dei nodi e delle maglie? Quale principio di conservazione esprime ciascuna?
    > Nodi: la somma delle correnti entranti in un nodo è uguale a quella delle uscenti (conservazione della carica). Maglie: la somma algebrica delle differenze di potenziale lungo una maglia chiusa è zero (conservazione dell'energia).
1. Cos'è l'effetto Joule? Come si calcola la potenza dissipata da un resistore?
    > È il riscaldamento di un conduttore percorso da corrente: l'energia elettrica si trasforma in energia interna per gli urti degli elettroni con il reticolo. La potenza dissipata è $P = \Delta V\,i$.
    * Quali sono le tre forme equivalenti della formula della potenza?
        > $P = \Delta V\,i = R\,i^2 = \dfrac{(\Delta V)^2}{R}$, equivalenti grazie alla prima legge di Ohm.
    * Come si calcola il costo dell'energia elettrica consumata da un elettrodomestico?
        > Si calcola l'energia $E = P\,\Delta t$ in kilowattora (potenza in kW per tempo in ore) e la si moltiplica per il prezzo al kWh: per esempio $2\ \text{kW}$ per $3\ \text{h}$ fanno $6\ \text{kWh}$.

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

**Potenza ed energia**

| Relazione | Formula |
|---|---|
| Potenza dissipata (effetto Joule) | $P = \Delta V\, i = R\,i^2 = \dfrac{(\Delta V)^2}{R} \quad [\text{W}]$ |
| Energia consumata in un tempo $\Delta t$ | $E = P\,\Delta t \qquad 1\ \text{kWh} = 3{,}6 \cdot 10^6\ \text{J}$ |
| Costo dell'energia | $\text{costo} = E\,[\text{kWh}] \times \text{prezzo}\,[\text{€/kWh}]$ |
{{< /formulario >}}
