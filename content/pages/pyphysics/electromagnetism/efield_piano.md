+++
title = 'Campo elettrico di un piano infinito con il teorema di Gauss'
date = 2026-11-27T10:00:00+01:00
+++

Un piano infinito carico in modo uniforme genera un campo elettrico di modulo

$$E = \frac{\sigma}{2 \varepsilon_0}$$

dove $\sigma$ è la **densità superficiale di carica** (carica per unità di area, in $\text{C/m}^2$). Il risultato sorprende: il campo **non dipende dalla distanza** dal piano.

Ricaviamo questo risultato con il **teorema di Gauss**, seguendo gli stessi passi usati per il [filo infinito]({{< ref "/pages/pyphysics/electromagnetism/efield_filo" >}} "Campo elettrico di un filo infinito").

<h2>Il teorema di Gauss in breve</h2>

Il flusso del campo elettrico attraverso una superficie **chiusa** $S$ è uguale alla carica racchiusa divisa per $\varepsilon_0$:

$$\Phi_S(\vec E) = \frac{q_{int}}{\varepsilon_0}$$

Per sfruttarlo scegliamo una superficie le cui parti siano o perpendicolari al campo (flusso nullo), o attraversate da un campo parallelo alla normale e di modulo costante (flusso $E \cdot S$). Il procedimento è sempre lo stesso, in quattro passi:

1. dalla **simmetria** si capisce la direzione di $\vec E$ e da cosa dipende il suo modulo;
2. si sceglie una **superficie di Gauss** chiusa, adatta alla simmetria, che passi per $P$;
3. si calcola il **flusso** attraverso la superficie;
4. si calcola la **carica interna**, si uguagliano le due espressioni e si ricava $E$.

<h2>1. La simmetria del problema</h2>

Consideriamo un piano infinito con densità di carica $\sigma$ uniforme, che supponiamo positiva. Sia $P$ un punto a distanza $d$ dal piano e sia $P'$ il punto del piano più vicino a $P$.

Per ogni piccola porzione di carica che si trova da una parte di $P'$ ne esiste una uguale nella posizione simmetrica rispetto a $P'$. Come per il filo, le componenti dei loro campi parallele al piano **si annullano**, mentre quelle perpendicolari al piano si sommano. Quindi:

* il campo $\vec E$ è **perpendicolare al piano**, e se $\sigma > 0$ si allontana dal piano da **entrambe le parti**;
* il modulo $E$ può dipendere **solo dalla distanza $d$**, ed è lo stesso a distanza $d$ da una parte o dall'altra del piano: spostandosi parallelamente al piano, o guardandolo dall'altra faccia, la situazione non cambia.

<h2>2. La superficie di Gauss</h2>

Scegliamo un **cilindro** con l'asse perpendicolare al piano, tagliato a metà dal piano stesso. Le due basi hanno area $A$ e si trovano entrambe a distanza $d$ dal piano, una per parte; una delle due passa per $P$.

![gauss_piano](/static/img/electromagnetism/gauss_piano.svg "Piano carico visto di taglio e superficie di Gauss cilindrica")

Anche in questo caso la superficie è chiusa ed è formata da tre parti: le due basi di area $A$ e la superficie laterale $S_L$.

<h2>3. Il flusso attraverso il cilindro</h2>

* **Superficie laterale** $S_L$: la normale $\hat n_L$ è parallela al piano, mentre $\vec E$ è perpendicolare al piano. L'angolo è di $90^\circ$ e il flusso è **nullo**.
* **Basi**: su ciascuna base la normale uscente $\hat n$ è perpendicolare al piano e punta verso l'esterno del cilindro, proprio come $\vec E$. Il campo è parallelo alla normale ($\theta = 0^\circ$) e ha lo stesso modulo in tutti i punti della base, perché sono tutti a distanza $d$ dal piano. Ogni base contribuisce con un flusso $E \cdot A$.

Il flusso totale è quindi:

$$\Phi_S(\vec E) = E A + 0 + E A = 2 E A$$

Il fattore $2$ nasce dal fatto che il campo esce dal cilindro attraverso **entrambe** le basi.

<h2>4. Carica interna e risultato</h2>

Il cilindro racchiude la porzione di piano che sta al suo interno: un disco di area $A$. Per definizione di densità superficiale di carica:

$$q_{int} = \sigma A$$

Applichiamo il teorema di Gauss:

$$2 E A = \frac{\sigma A}{\varepsilon_0}$$

L'area $A$ si semplifica e si ottiene:

$$\boxed{E = \frac{\sigma}{2 \varepsilon_0}}$$

<h2>Osservazioni</h2>

* **Il campo non dipende né da $A$ né da $d$.** L'area delle basi è una nostra scelta e si semplifica; la distanza $d$ non compare mai nel calcolo. Il campo di un piano infinito è **uniforme**: le linee di campo sono rette parallele ed equidistanti, perpendicolari al piano.
* **Il verso cambia attraversando il piano.** Se chiamiamo $x$ l'asse perpendicolare al piano, la componente $E_x$ vale $+\dfrac{\sigma}{2\varepsilon_0}$ da una parte e $-\dfrac{\sigma}{2\varepsilon_0}$ dall'altra: attraversando il piano il campo ha un salto pari a $\dfrac{\sigma}{\varepsilon_0}$.
* **Se $\sigma < 0$** il modulo è lo stesso, ma il campo è diretto verso il piano da entrambe le parti.
* **Un piano reale non è infinito.** La formula vale bene per i punti la cui distanza dal piano è piccola rispetto alle dimensioni della lastra, e lontani dai bordi.

Il grafico mostra la componente $E_x$ del campo, in unità di $\dfrac{\sigma}{2\varepsilon_0}$, in funzione della posizione $x$; il piano carico si trova in $x = 0$.

{{< grafico >}}
{
  "x": [-4, 4], "y": [-2, 2], "alt": 260,
  "descrizione": "Componente E_x del campo di un piano infinito carico posto in x = 0: costante e positiva a destra, costante e negativa a sinistra",
  "curve": [
    {"y": "x > 0 ? 1 : NaN", "colore": "#AA0000", "etichetta": "Eₓ = +σ/2ε₀", "xEtichetta": 1.5},
    {"y": "x < 0 ? -1 : NaN", "colore": "#AA0000", "etichetta": "Eₓ = −σ/2ε₀", "xEtichetta": -3.5}
  ]
}
{{< /grafico >}}

<h3>Due piani con cariche opposte</h3>

Due piani paralleli con densità di carica $+\sigma$ e $-\sigma$ (come le armature di un **condensatore piano**) generano un campo che si trova sommando i campi dei due piani:

* **tra i due piani** i due campi hanno lo stesso verso e si sommano: $E = \dfrac{\sigma}{2\varepsilon_0} + \dfrac{\sigma}{2\varepsilon_0} = \dfrac{\sigma}{\varepsilon_0}$;
* **all'esterno** i due campi hanno versi opposti e si annullano: $E = 0$.

<h3>Lastra conduttrice</h3>

Sulla superficie di un **conduttore** in equilibrio la carica si dispone sulla superficie esterna e all'interno del conduttore il campo è nullo. Ripetendo il calcolo con il cilindro, la base che si trova dentro il conduttore non dà flusso: rimane solo $E A = \dfrac{\sigma A}{\varepsilon_0}$, quindi appena fuori dalla superficie di un conduttore

$$E = \frac{\sigma}{\varepsilon_0}$$

cioè il doppio del campo di un piano carico isolato. Ritroveremo questo risultato studiando la [sfera conduttrice]({{< ref "/pages/pyphysics/electromagnetism/efield_sfera" >}} "Campo elettrico di una sfera carica").

<h2>Esempio</h2>

Una grande lastra isolante ha una densità di carica uniforme $\sigma = 5{,}0 \, \text{nC/m}^2$. Calcolare il campo elettrico a $2 \, \text{cm}$ e a $10 \, \text{cm}$ dalla lastra.

$$E = \frac{\sigma}{2 \varepsilon_0} = \frac{5{,}0 \times 10^{-9}}{2 \cdot 8{,}85 \times 10^{-12}} \approx 2{,}8 \times 10^2 \, \text{N/C}$$

Il valore è **lo stesso a entrambe le distanze**: finché ci si trova lontani dai bordi della lastra, il campo non dipende dalla distanza.

[Introduzione al campo elettrico]({{< ref "/pages/pyphysics/electromagnetism/efield_intro" >}} "Introduzione al campo elettrico")

[Campo elettrico di un filo infinito]({{< ref "/pages/pyphysics/electromagnetism/efield_filo" >}} "Campo elettrico di un filo infinito")

[Campo elettrico di una sfera carica]({{< ref "/pages/pyphysics/electromagnetism/efield_sfera" >}} "Campo elettrico di una sfera carica")
