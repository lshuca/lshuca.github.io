+++
title = 'Campo elettrico di un filo infinito con il teorema di Gauss'
date = 2025-11-04T10:30:00+01:00
+++

Il campo elettrico generato da un filo rettilineo infinito, carico in modo uniforme, è spesso ricordato solo come formula:

$$E = \frac{\lambda}{2 \pi \varepsilon_0 r}$$

dove $\lambda$ è la **densità lineare di carica** (carica per unità di lunghezza, in $\text{C/m}$) ed $r$ è la distanza del punto $P$ dal filo.

Calcolare questo campo sommando con la legge di Coulomb i contributi di tutti i tratti del filo è lungo e richiede strumenti matematici avanzati. Il **teorema di Gauss** permette invece di ottenerlo in pochi passaggi, sfruttando la simmetria del problema.

<h2>Il teorema di Gauss in breve</h2>

Il flusso del campo elettrico attraverso una superficie **chiusa** $S$ è uguale alla carica totale racchiusa dalla superficie, divisa per $\varepsilon_0$:

$$\Phi_S(\vec E) = \frac{q_{int}}{\varepsilon_0}$$

Per un pezzetto di superficie di area $\Delta S$, con normale $\hat n$ uscente, il flusso vale $\Delta \Phi = E \, \Delta S \cos\theta$, dove $\theta$ è l'angolo tra $\vec E$ e $\hat n$.

Il teorema vale per qualunque superficie chiusa, ma diventa uno strumento di calcolo solo se riusciamo a scegliere $S$ in modo che su ciascuna delle sue parti valga una di queste due condizioni:

* $\vec E$ è **perpendicolare** a $\hat n$ ($\cos 90^\circ = 0$): il flusso attraverso quella parte è nullo;
* $\vec E$ è **parallelo** a $\hat n$ ($\cos 0^\circ = 1$) e ha lo **stesso modulo** in tutti i punti: il flusso è semplicemente $E \cdot S$.

Il procedimento è sempre lo stesso, in quattro passi:

1. dalla **simmetria** si capisce la direzione di $\vec E$ e da cosa dipende il suo modulo;
2. si sceglie una **superficie di Gauss** chiusa, adatta alla simmetria, che passi per $P$;
3. si calcola il **flusso** attraverso la superficie;
4. si calcola la **carica interna**, si uguagliano le due espressioni e si ricava $E$.

<h2>1. La simmetria del problema</h2>

Consideriamo un filo infinito con densità di carica $\lambda$ uniforme, che per fissare le idee supponiamo positiva.

Dividiamo il filo in tanti piccoli tratti. Per ogni tratto $q_1$ che si trova sopra il punto $P$ ne esiste uno uguale $q_2$, alla stessa distanza, che si trova sotto. I loro campi $\vec E_1$ ed $\vec E_2$ hanno la stessa componente perpendicolare al filo, mentre le componenti parallele al filo sono opposte e **si annullano**.

![efield_gauss](/static/img/electromagnetism/efield_gauss.png "Le componenti parallele al filo si annullano a coppie")

Ripetendo il ragionamento per tutte le coppie di tratti si conclude che:

* il campo $\vec E$ è **radiale**: perpendicolare al filo, uscente se $\lambda > 0$ ed entrante se $\lambda < 0$;
* il modulo $E$ dipende **solo dalla distanza $r$** dal filo: ruotando attorno al filo o spostandosi lungo di esso la situazione non cambia, perché il filo è infinito e uniforme.

<h2>2. La superficie di Gauss</h2>

Ci serve una superficie chiusa i cui punti si trovino, almeno in parte, tutti alla stessa distanza dal filo. Scegliamo un **cilindro coassiale** al filo, di raggio $r$ (così passa per $P$) e di altezza $h$ qualsiasi.

![efield_all](/static/img/electromagnetism/efield_all.png "Filo carico, punto P e superficie di Gauss cilindrica")

Il cilindro è una superficie chiusa formata da tre parti: la base superiore $S_{\uparrow}$, la base inferiore $S_{\downarrow}$ e la superficie laterale $S_L$.

<h2>3. Il flusso attraverso il cilindro</h2>

Il flusso totale è la somma dei flussi attraverso le tre parti:

$$\Phi_S(\vec E) = \Phi_{S_{\uparrow}}(\vec E) + \Phi_{S_L}(\vec E) + \Phi_{S_{\downarrow}}(\vec E)$$

![efield_norm](/static/img/electromagnetism/efield_norm.png "Normali alle basi del cilindro")

* **Basi** $S_{\uparrow}$ e $S_{\downarrow}$: le normali $\hat n_{\uparrow}$ e $\hat n_{\downarrow}$ sono parallele al filo, mentre $\vec E$ è radiale, cioè perpendicolare al filo. L'angolo è di $90^\circ$ e il flusso attraverso le basi è **nullo**.
* **Superficie laterale** $S_L$: la normale $\hat n_L$ è radiale, quindi parallela a $\vec E$ ($\theta = 0^\circ$). Inoltre tutti i punti di $S_L$ sono alla stessa distanza $r$ dal filo, quindi $E$ ha lo stesso valore ovunque su $S_L$. Il flusso è il prodotto del modulo del campo per l'area.

L'area della superficie laterale del cilindro è $S_L = 2\pi r h$, quindi:

$$\Phi_S(\vec E) = 0 + E \cdot 2 \pi r h + 0 = 2 \pi r h \, E$$

<h2>4. Carica interna e risultato</h2>

Il cilindro racchiude un tratto di filo lungo $h$. Per definizione di densità lineare di carica:

$$q_{int} = \lambda h$$

Applichiamo il teorema di Gauss uguagliando le due espressioni del flusso:

$$2 \pi r h \, E = \frac{\lambda h}{\varepsilon_0}$$

L'altezza $h$ si semplifica e si ottiene:

$$\boxed{E(r) = \frac{\lambda}{2 \pi \varepsilon_0 r}}$$

Ricordando che $k_e = \dfrac{1}{4\pi\varepsilon_0}$, lo stesso risultato si può scrivere come $E = \dfrac{2 k_e \lambda}{r}$. In forma vettoriale, indicando con $\hat r$ il versore radiale che si allontana dal filo:

$$\vec E = \frac{\lambda}{2 \pi \varepsilon_0 r} \, \hat r$$

<h2>Osservazioni</h2>

* **Il risultato non dipende da $h$.** L'altezza del cilindro è una nostra scelta e infatti si semplifica: il campo è una proprietà del filo, non della superficie usata per calcolarlo.
* **Il campo decresce come $1/r$**, più lentamente del campo di una carica puntiforme, che decresce come $1/r^2$. Raddoppiando la distanza dal filo il campo si dimezza, mentre quello di una carica puntiforme diventa un quarto.
* **Se $\lambda < 0$** il modulo è lo stesso (con $|\lambda|$ al posto di $\lambda$), ma il campo è diretto verso il filo.
* **Un filo reale non è infinito.** La formula è un'ottima approssimazione per i punti molto vicini al filo rispetto alla sua lunghezza e lontani dalle estremità. Vicino alle estremità la simmetria si rompe: le coppie $q_1$, $q_2$ non si compensano più e il campo non è più radiale.

Il grafico confronta l'andamento del campo del filo con quello di una carica puntiforme. Entrambi i campi sono scritti in modo da valere $1$ alla distanza $r = 1$.

{{< grafico >}}
{
  "x": [0, 5], "y": [-0.3, 3], "alt": 320,
  "descrizione": "Andamento del campo elettrico di un filo infinito (1/r) confrontato con quello di una carica puntiforme (1/r²)",
  "curve": [
    {"y": "x > 0 ? 1 / x : NaN", "colore": "#AA0000", "etichetta": "filo: E ∝ 1/r", "xEtichetta": 2.6},
    {"y": "x > 0 ? 1 / (x * x) : NaN", "colore": "#1F4FBF", "etichetta": "carica puntiforme: E ∝ 1/r²", "xEtichetta": 1.15}
  ]
}
{{< /grafico >}}

<h2>Esempio</h2>

Un filo molto lungo ha una densità di carica $\lambda = 3{,}0 \, \mu\text{C/m}$. Calcolare il campo elettrico a una distanza $r = 20 \, \text{cm}$ dal filo.

$$E = \frac{2 k_e \lambda}{r} = \frac{2 \cdot 8{,}99 \times 10^9 \cdot 3{,}0 \times 10^{-6}}{0{,}20} \approx 2{,}70 \times 10^5 \, \text{N/C}$$

Il campo è perpendicolare al filo e diretto verso l'esterno, perché $\lambda > 0$. A $40 \, \text{cm}$ dal filo varrebbe la metà, circa $1{,}35 \times 10^5 \, \text{N/C}$.

[Introduzione al campo elettrico]({{< ref "/pages/pyphysics/electromagnetism/efield_intro" >}} "Introduzione al campo elettrico")

[Campo elettrico di un piano infinito]({{< ref "/pages/pyphysics/electromagnetism/efield_piano" >}} "Campo elettrico di un piano infinito")

[Campo elettrico di una sfera carica]({{< ref "/pages/pyphysics/electromagnetism/efield_sfera" >}} "Campo elettrico di una sfera carica")
