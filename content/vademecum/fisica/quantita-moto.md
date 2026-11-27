+++
title = "Quantità di moto e urti"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 40
ripasso = ['/vademecum/fisica/dinamica', '/vademecum/fisica/lavoro-energia', '/vademecum/fisica/vettori', '/pages/pyphysics/vectors/gen_vec_sum', '/pages/pyphysics/vectors/vec_cartesian']
+++

1. Come si definisce la quantità di moto di un corpo? È una grandezza scalare o vettoriale? Qual è la sua unità di misura?
    > È il prodotto della massa per la velocità, $\vec p = m\,\vec v$: è un vettore con la stessa direzione e lo stesso verso della velocità. Si misura in $\text{kg} \cdot \text{m/s}$.
1. Come si definisce l'impulso di una forza? Qual è la sua unità di misura?
    > È il prodotto della forza per l'intervallo di tempo in cui agisce, $\vec I = \vec F\,\Delta t$: è un vettore con la direzione e il verso della forza. Si misura in $\text{N} \cdot \text{s}$, equivalente a $\text{kg} \cdot \text{m/s}$.
    * Cosa afferma il teorema dell'impulso?
        > L'impulso della forza risultante che agisce su un corpo è uguale alla variazione della sua quantità di moto: $\vec I = \Delta\vec p = \vec p_f - \vec p_i$.
    * Come si calcola l'impulso dal grafico forza-tempo?
        > L'impulso è l'area compresa tra il grafico $F$-$t$ e l'asse dei tempi; vale anche se la forza non è costante.
    * Perché airbag e caschi riducono la forza dell'urto?
        > Allungano la durata $\Delta t$ dell'urto: a parità di variazione della quantità di moto, la forza media $F = \Delta p / \Delta t$ diventa più piccola.
1. Come si scrive il secondo principio della dinamica usando la quantità di moto?
    > $\vec F_{\text{tot}} = \dfrac{\Delta\vec p}{\Delta t}$: la forza risultante è uguale alla rapidità con cui varia la quantità di moto. Se la massa è costante si ritrova $\vec F = m\,\vec a$.
1. Cos'è un sistema isolato? Cosa afferma il principio di conservazione della quantità di moto?
    > È un sistema su cui la risultante delle forze esterne è nulla (o trascurabile). In un sistema isolato la quantità di moto totale si conserva: $\vec p_{\text{tot}, i} = \vec p_{\text{tot}, f}$.
    * Che legame c'è con il terzo principio della dinamica?
        > Le forze interne agiscono a coppie uguali e opposte (terzo principio), quindi i loro impulsi si annullano: ciò che un corpo guadagna in quantità di moto, l'altro lo perde.
1. Come si spiegano con la conservazione della quantità di moto il rinculo di un fucile e la propulsione di un razzo?
    > Prima dello sparo fucile e proiettile sono fermi, $\vec p_{\text{tot}} = \vec 0$: dopo, il fucile acquista una quantità di moto opposta a quella del proiettile, $v_2 = -\frac{m_1}{m_2}\,v_1$. Allo stesso modo il razzo espelle gas all'indietro e riceve una spinta in avanti, anche nel vuoto.
1. Che differenza c'è tra urto elastico e urto anelastico?
    > In entrambi si conserva la quantità di moto; nell'urto elastico si conserva anche l'energia cinetica, in quello anelastico una parte dell'energia cinetica si trasforma in altre forme.
    * In quale tipo di urto si conserva la quantità di moto? E l'energia cinetica?
        > La quantità di moto si conserva in ogni urto di un sistema isolato; l'energia cinetica si conserva solo nell'urto elastico.
    * Cosa caratterizza un urto completamente anelastico?
        > Dopo l'urto i corpi restano uniti e si muovono con la stessa velocità $V$; è l'urto in cui si perde la massima energia cinetica.
1. Come si risolve un urto completamente anelastico in una dimensione?
    > Si impone la conservazione della quantità di moto con un'unica velocità finale: $V = \dfrac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$, con le velocità prese con il loro segno.
    * Dove finisce l'energia cinetica che non si conserva?
        > Si trasforma in energia interna (i corpi si scaldano), in lavoro di deformazione e in suono.
1. Come si risolve un urto elastico in una dimensione?
    > Si mettono a sistema la conservazione della quantità di moto e quella dell'energia cinetica; se il secondo corpo è fermo, $v_1' = \frac{m_1 - m_2}{m_1 + m_2}\,v_1$ e $v_2' = \frac{2\,m_1}{m_1 + m_2}\,v_1$.
    * Cosa succede se un corpo urta elasticamente un corpo fermo di uguale massa?
        > I due corpi si scambiano le velocità: il primo si ferma e il secondo parte con la velocità che aveva il primo (come nel biliardo).
1. Come si studia un urto in due dimensioni?
    > Si scompongono le velocità lungo due assi $x$ e $y$ e si scrive la conservazione della quantità di moto per ciascuna componente: $p_{x,i} = p_{x,f}$ e $p_{y,i} = p_{y,f}$.
    * Perché bisogna scrivere la conservazione della quantità di moto separatamente lungo $x$ e lungo $y$?
        > Perché la quantità di moto è un vettore: la conservazione del vettore equivale alla conservazione di ciascuna delle sue componenti.
1. Cos'è il centro di massa di un sistema? Come si muove se il sistema è isolato?
    > È il punto la cui posizione è la media delle posizioni dei corpi pesata con le masse, $x_{cm} = \frac{m_1 x_1 + m_2 x_2 + \dots}{m_1 + m_2 + \dots}$. Se il sistema è isolato $\vec v_{cm} = \vec p_{\text{tot}}/M$ è costante: il centro di massa resta fermo o si muove di moto rettilineo uniforme.

{{< formulario >}}
**Quantità di moto e impulso**

| Relazione | Formula |
|---|---|
| Quantità di moto (vettore) | $\vec p = m\,\vec v \quad [\text{kg} \cdot \text{m/s}]$ |
| Impulso di una forza costante | $\vec I = \vec F\,\Delta t \quad [\text{N} \cdot \text{s}]$ |
| Teorema dell'impulso | $\vec I = \Delta\vec p = \vec p_f - \vec p_i$ |
| Impulso dal grafico forza-tempo | $I = \text{area sottesa al grafico } F\text{-}t$ |
| Secondo principio della dinamica | $\vec F_{\text{tot}} = \dfrac{\Delta\vec p}{\Delta t}$ |

**Conservazione e urti**

| Relazione | Formula |
|---|---|
| Conservazione della quantità di moto (sistema isolato) | $\vec p_{\text{tot}, i} = \vec p_{\text{tot}, f}$ |
| Rinculo (sistema inizialmente fermo) | $m_1\,\vec v_1 + m_2\,\vec v_2 = \vec 0 \qquad v_2 = -\dfrac{m_1}{m_2}\,v_1$ |
| Urto completamente anelastico (i corpi restano uniti) | $m_1 v_1 + m_2 v_2 = (m_1 + m_2)\,V \qquad V = \dfrac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$ |
| Energia cinetica dissipata in un urto anelastico | $K_i - K_f > 0$ |
| Urto elastico: si conservano quantità di moto ed energia cinetica | $m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2' \qquad \dfrac{1}{2} m_1 v_1^2 + \dfrac{1}{2} m_2 v_2^2 = \dfrac{1}{2} m_1 v_1'^2 + \dfrac{1}{2} m_2 v_2'^2$ |
| Urto elastico con il secondo corpo fermo | $v_1' = \dfrac{m_1 - m_2}{m_1 + m_2}\,v_1 \qquad v_2' = \dfrac{2\,m_1}{m_1 + m_2}\,v_1$ |
| Urto in due dimensioni | $p_{x,i} = p_{x,f} \qquad p_{y,i} = p_{y,f}$ |

**Centro di massa**

| Relazione | Formula |
|---|---|
| Posizione del centro di massa | $x_{cm} = \dfrac{m_1 x_1 + m_2 x_2 + \dots}{m_1 + m_2 + \dots}$ |
| Velocità del centro di massa (costante se il sistema è isolato) | $\vec v_{cm} = \dfrac{\vec p_{\text{tot}}}{M}$ |
{{< /formulario >}}
