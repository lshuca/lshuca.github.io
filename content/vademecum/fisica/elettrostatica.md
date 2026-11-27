+++
title = "Carica e campo elettrico"
disciplina = 'fisica'
anno = 5
classi = [5]
weight = 10
ripasso = ['/vademecum/fisica/vettori', '/pages/pyphysics/vectors/gen_vec_sum', '/pages/pyphysics/electromagnetism/efield_intro', '/pages/pyphysics/electromagnetism/efield_punti', '/pages/pyphysics/electromagnetism/efield_filo', '/pages/pyphysics/electromagnetism/efield_piano', '/pages/pyphysics/electromagnetism/efield_sfera', '/strumenti/campo-elettrico']
+++

1. Cos'è la carica elettrica? Qual è la sua unità di misura?
    > È la proprietà della materia responsabile delle interazioni elettriche; ne esistono due tipi, positiva e negativa: cariche dello stesso segno si respingono, di segno opposto si attraggono. Si misura in coulomb ($\text{C}$).
    * Cosa significa che la carica è quantizzata? Quanto vale la carica elementare?
        > Ogni carica è un multiplo intero della carica elementare, $Q = n\,e$, con $e = 1{,}602 \cdot 10^{-19}\ \text{C}$ (il protone ha carica $+e$, l'elettrone $-e$).
    * Cosa afferma il principio di conservazione della carica?
        > In un sistema isolato la somma algebrica delle cariche resta costante: le cariche non si creano né si distruggono, si trasferiscono da un corpo all'altro.
1. Come si elettrizza un corpo (strofinio, contatto, induzione)?
    > Per strofinio, elettroni passano da un corpo all'altro, che si caricano con segni opposti; per contatto, un conduttore carico cede parte della sua carica a un altro, che si carica con lo stesso segno; per induzione, un corpo carico avvicinato separa le cariche di un conduttore che, collegato a terra e poi isolato, resta carico con segno opposto.
    * Che differenza c'è tra conduttori e isolanti?
        > Nei conduttori (i metalli) ci sono elettroni liberi di muoversi; negli isolanti le cariche restano vincolate agli atomi.
    * Cos'è la polarizzazione di un isolante? Perché un pettine strofinato attira i pezzetti di carta?
        > In un isolante vicino a un corpo carico le molecole si deformano o si orientano e le cariche si spostano leggermente, senza passare da un corpo all'altro. Il pettine polarizza la carta: la carica di segno opposto è più vicina al pettine, quindi l'attrazione prevale sulla repulsione.
1. Cosa afferma la legge di Coulomb?
    > La forza tra due cariche puntiformi è proporzionale al prodotto delle cariche e inversamente proporzionale al quadrato della distanza: $F = k\,\dfrac{\lvert q_1 \rvert\,\lvert q_2 \rvert}{r^2}$. È diretta lungo la congiungente, repulsiva per cariche concordi e attrattiva per cariche discordi.
    * Quanto vale la costante $k$? Che relazione ha con la costante dielettrica del vuoto $\varepsilon_0$?
        > $k = 8{,}99 \cdot 10^9\ \text{N} \cdot \text{m}^2/\text{C}^2$, legata a $\varepsilon_0$ da $k = \dfrac{1}{4\pi\varepsilon_0}$.
    * Come cambia la forza in un mezzo diverso dal vuoto?
        > Diminuisce di un fattore pari alla costante dielettrica relativa del mezzo: $F = F_0/\varepsilon_r$.
1. Come si calcola la forza risultante su una carica dovuta a più cariche?
    > Si calcola con la legge di Coulomb la forza di ciascuna carica, come se le altre non ci fossero, e si sommano le forze come vettori (principio di sovrapposizione), di solito per componenti.
    * Perché bisogna sommare le forze come vettori?
        > Perché le forze hanno direzioni diverse: il modulo della risultante in generale non è la somma dei moduli.
1. Come si definisce il campo elettrico? Qual è la sua unità di misura?
    > È la forza per unità di carica che agirebbe su una carica di prova positiva posta in quel punto: $\vec E = \vec F / q$. Si misura in $\text{N/C}$.
    * Perché il campo non dipende dalla carica di prova?
        > Perché la forza è proporzionale a $q$: nel rapporto $F/q$ la carica di prova si semplifica e resta una grandezza che dipende solo dalle cariche sorgenti e dalla posizione.
    * Quanto vale il campo generato da una carica puntiforme?
        > $E = k\,\dfrac{\lvert Q \rvert}{r^2}$, radiale: uscente se $Q$ è positiva, entrante se è negativa.
    * Come si trova il campo generato da più cariche?
        > Si sommano come vettori i campi generati da ciascuna carica: $\vec E = \vec E_1 + \vec E_2 + \dots$
1. Cosa sono le linee di campo? Come sono fatte per una carica, un dipolo, due lastre cariche?
    > Sono linee tangenti in ogni punto al campo, che escono dalle cariche positive ed entrano in quelle negative. Per una carica sono radiali; per un dipolo escono dalla carica positiva e si incurvano fino alla negativa; tra due lastre con cariche opposte sono parallele ed equidistanti (campo uniforme).
    * Perché due linee di campo non si incrociano mai?
        > Perché in ogni punto il campo ha una sola direzione: in un incrocio ce ne sarebbero due.
    * Come si capisce dalle linee dove il campo è più intenso?
        > Il campo è più intenso dove le linee sono più fitte.
1. Come si muove una carica in un campo elettrico uniforme?
    > Subisce una forza costante, quindi ha accelerazione costante $a = \lvert q \rvert E/m$: moto uniformemente accelerato, nel verso del campo se la carica è positiva e in verso opposto se è negativa; se entra con velocità perpendicolare al campo descrive una parabola.
    * Che analogia c'è con il moto di un corpo nel campo gravitazionale?
        > È lo stesso moto di un corpo lanciato nel campo gravitazionale (rettilineo accelerato o parabolico), con l'accelerazione $\lvert q \rvert E/m$ al posto di $g$.
1. Cos'è il flusso del campo elettrico attraverso una superficie? Da cosa dipende?
    > Misura quante linee di campo attraversano la superficie: per una superficie piana $\Phi = E\,S\cos\theta$. Dipende dall'intensità del campo, dall'area e dall'inclinazione della superficie rispetto al campo.
1. Cosa afferma il teorema di Gauss?
    > Il flusso del campo elettrico attraverso una qualsiasi superficie chiusa è uguale alla carica interna divisa per $\varepsilon_0$: $\Phi = Q_{\text{int}}/\varepsilon_0$.
    * Perché il flusso attraverso una superficie chiusa dipende solo dalle cariche interne?
        > Le linee generate da una carica esterna entrano nella superficie ed escono, dando flusso totale nullo; solo le linee delle cariche interne la attraversano una volta sola.
1. Come si usa il teorema di Gauss per trovare il campo di un filo, di un piano, di una sfera?
    > Si sceglie una superficie gaussiana adatta alla simmetria, si scrive il flusso e lo si uguaglia a $Q_{\text{int}}/\varepsilon_0$: si ottiene $E = \frac{\lambda}{2\pi\varepsilon_0\,r}$ per il filo, $E = \frac{\sigma}{2\varepsilon_0}$ per il piano, $E = k\,\frac{Q}{r^2}$ fuori dalla sfera.
    * Come si sceglie la superficie gaussiana?
        > Con la stessa simmetria della carica, in modo che il campo sia perpendicolare alla superficie e costante (o parallelo a essa): un cilindro coassiale per il filo, un cilindro che attraversa il piano, una sfera concentrica per la sfera.
    * Come varia il campo con la distanza in ciascuno dei tre casi?
        > Filo: $E$ diminuisce come $1/r$. Piano: $E$ è costante. Sfera: fuori diminuisce come $1/r^2$ (come per una carica puntiforme), dentro una sfera isolante uniformemente carica cresce proporzionalmente a $r$.
1. Come si distribuisce la carica in un conduttore in equilibrio? Quanto vale il campo al suo interno?
    > La carica si dispone sulla superficie esterna e il campo all'interno è nullo; appena fuori il campo è perpendicolare alla superficie e vale $E = \sigma/\varepsilon_0$.
    * Cos'è la gabbia di Faraday? Perché in auto si è al sicuro durante un temporale?
        > È un involucro conduttore chiuso (anche una rete) dentro il quale il campo elettrico è nullo. La carrozzeria metallica dell'auto fa da gabbia: la carica del fulmine scorre sulla superficie esterna.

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
