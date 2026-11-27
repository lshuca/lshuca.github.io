+++
title = 'Campo elettrico di una sfera carica con il teorema di Gauss'
date = 2026-11-27T10:00:00+01:00
+++

Consideriamo una sfera di raggio $R$ con carica totale $Q$. Vogliamo trovare il campo elettrico in un punto $P$ a distanza $r$ dal centro, sia **fuori** ($r > R$) sia **dentro** ($r < R$) la sfera.

Il risultato dipende da come è distribuita la carica, e quindi dal materiale della sfera:

* in una **sfera conduttrice** le cariche sono libere di muoversi e, in equilibrio, si dispongono tutte sulla **superficie**;
* in una **sfera isolante** carica in modo uniforme le cariche restano dove sono e riempiono tutto il **volume**, con densità di carica $\rho = \dfrac{Q}{\frac{4}{3}\pi R^3}$ (in $\text{C/m}^3$).

Usiamo il **teorema di Gauss**, seguendo gli stessi passi usati per il [filo infinito]({{< ref "/pages/pyphysics/electromagnetism/efield_filo" >}} "Campo elettrico di un filo infinito") e per il [piano infinito]({{< ref "/pages/pyphysics/electromagnetism/efield_piano" >}} "Campo elettrico di un piano infinito"). Vedremo che il flusso si calcola una volta sola, per tutti i casi: l'unica cosa che cambia da caso a caso è la carica interna.

<h2>Il teorema di Gauss in breve</h2>

Il flusso del campo elettrico attraverso una superficie **chiusa** $S$ è uguale alla carica racchiusa divisa per $\varepsilon_0$:

$$\Phi_S(\vec E) = \frac{q_{int}}{\varepsilon_0}$$

Il procedimento è sempre lo stesso, in quattro passi:

1. dalla **simmetria** si capisce la direzione di $\vec E$ e da cosa dipende il suo modulo;
2. si sceglie una **superficie di Gauss** chiusa, adatta alla simmetria, che passi per $P$;
3. si calcola il **flusso** attraverso la superficie;
4. si calcola la **carica interna**, si uguagliano le due espressioni e si ricava $E$.

<h2>1. La simmetria del problema</h2>

In entrambi i casi la carica è distribuita con **simmetria sferica**: ruotando la sfera attorno al suo centro, in qualunque modo, la distribuzione di carica non cambia. Di conseguenza:

* il campo $\vec E$ è **radiale**: diretto lungo la retta che congiunge il centro con $P$, uscente se $Q > 0$. Una componente non radiale indicherebbe una direzione privilegiata, che una sfera uniforme non ha;
* il modulo $E$ dipende **solo dalla distanza $r$** dal centro.

<h2>2. La superficie di Gauss</h2>

La superficie i cui punti sono tutti alla stessa distanza dal centro è una **sfera**. Scegliamo quindi come superficie di Gauss una sfera concentrica di raggio $r$, che passa per $P$. Per studiare il campo fuori useremo una sfera con $r > R$, per studiarlo dentro una sfera con $r < R$.

![gauss_sfera](/static/img/electromagnetism/gauss_sfera.svg "Superfici di Gauss sferiche (in verde) dentro e fuori una sfera conduttrice e una sfera isolante")

<h2>3. Il flusso attraverso la sfera di Gauss</h2>

In ogni punto della sfera di Gauss la normale uscente $\hat n$ è radiale, quindi parallela a $\vec E$ ($\theta = 0^\circ$). Inoltre tutti i punti sono alla stessa distanza $r$ dal centro, quindi $E$ ha lo stesso valore su tutta la superficie. L'area di una sfera di raggio $r$ è $4\pi r^2$, quindi:

$$\Phi_S(\vec E) = E \cdot 4 \pi r^2$$

Questo vale per **qualunque** $r$, dentro o fuori, e per entrambi i tipi di sfera. Applicando il teorema di Gauss si ottiene una formula generale:

$$E \cdot 4\pi r^2 = \frac{q_{int}}{\varepsilon_0} \qquad \Longrightarrow \qquad E(r) = \frac{q_{int}}{4\pi\varepsilon_0 r^2}$$

Resta da calcolare la carica $q_{int}$ racchiusa dalla sfera di Gauss nei diversi casi.

<h2>4. Carica interna e risultato</h2>

<h3>Fuori dalla sfera ($r > R$): conduttore e isolante</h3>

La sfera di Gauss racchiude tutta la sfera carica, quindi $q_{int} = Q$ in entrambi i casi:

$$\boxed{E(r) = \frac{Q}{4\pi\varepsilon_0 r^2} = k_e \frac{Q}{r^2}} \qquad (r > R)$$

All'esterno, una sfera carica genera lo **stesso campo di una carica puntiforme** $Q$ posta nel suo centro. Non importa come la carica sia distribuita all'interno, purché la distribuzione abbia simmetria sferica.

<h3>Dentro la sfera conduttrice ($r < R$)</h3>

Tutta la carica si trova sulla superficie della sfera, quindi la sfera di Gauss di raggio $r < R$ non racchiude nessuna carica: $q_{int} = 0$.

$$\boxed{E(r) = 0} \qquad (r < R, \text{ conduttore})$$

Il ragionamento si può anche percorrere al contrario. In un conduttore in equilibrio il campo interno deve essere nullo, altrimenti le cariche libere si muoverebbero. Se $E = 0$ in tutti i punti interni, il flusso attraverso qualunque superficie chiusa interna è nullo, e per il teorema di Gauss non c'è carica all'interno: la carica in eccesso di un conduttore può trovarsi **solo sulla sua superficie**.

<h3>Dentro la sfera isolante ($r < R$)</h3>

La carica è distribuita uniformemente in tutto il volume. La sfera di Gauss di raggio $r$ racchiude solo la carica contenuta nel suo volume:

$$q_{int} = \rho \cdot \frac{4}{3}\pi r^3 = \frac{Q}{\frac{4}{3}\pi R^3} \cdot \frac{4}{3}\pi r^3 = Q \, \frac{r^3}{R^3}$$

Sostituendo nella formula generale:

$$E(r) = \frac{1}{4\pi\varepsilon_0 r^2} \cdot Q \, \frac{r^3}{R^3}$$

$$\boxed{E(r) = \frac{Q}{4\pi\varepsilon_0 R^3} \, r = \frac{\rho}{3\varepsilon_0} \, r} \qquad (r < R, \text{ isolante})$$

All'interno della sfera isolante il campo **cresce linearmente** con la distanza dal centro: è nullo nel centro e massimo sulla superficie. Più ci si allontana dal centro, più carica si trova "sotto i piedi" del punto $P$; le cariche più esterne, invece, non contribuiscono al campo in $P$.

<h2>Riepilogo</h2>

| | dentro ($r < R$) | sulla superficie ($r = R$) | fuori ($r > R$) |
|---|---|---|---|
| **Sfera conduttrice** | $E = 0$ | $E = k_e \dfrac{Q}{R^2}$ (appena fuori) | $E = k_e \dfrac{Q}{r^2}$ |
| **Sfera isolante** | $E = k_e \dfrac{Q}{R^3}\, r$ | $E = k_e \dfrac{Q}{R^2}$ | $E = k_e \dfrac{Q}{r^2}$ |

Il grafico mostra il campo in funzione della distanza dal centro, in unità del valore $E_R = k_e \dfrac{Q}{R^2}$ che il campo assume sulla superficie. Sull'asse orizzontale c'è $r/R$: la superficie della sfera si trova in $r/R = 1$.

{{< grafico >}}
{
  "x": [0, 4], "y": [-0.15, 1.25], "alt": 340,
  "descrizione": "Campo elettrico di una sfera carica in funzione di r/R: dentro è nullo per il conduttore e cresce linearmente per l'isolante, fuori è uguale per entrambi e decresce come 1/r²",
  "curve": [
    {"x": "1", "colore": "#BBBBBB", "tratteggio": true, "spessore": 1},
    {"y": "x >= 1 ? 1 / (x * x) : NaN", "colore": "#2E7D32", "etichetta": "fuori: E ∝ 1/r² (entrambe)", "xEtichetta": 1.7},
    {"y": "x <= 1 ? x : NaN", "colore": "#AA0000", "etichetta": "isolante: E ∝ r", "xEtichetta": 0.25},
    {"y": "x < 1 ? 0 : NaN", "colore": "#1F4FBF", "spessore": 3, "etichetta": "conduttore: E = 0", "xEtichetta": 0.15}
  ]
}
{{< /grafico >}}

<h2>Osservazioni</h2>

* **Il campo sulla superficie del conduttore** si può trovare anche con la formula vista per la [lastra conduttrice]({{< ref "/pages/pyphysics/electromagnetism/efield_piano" >}} "Campo elettrico di un piano infinito"): con $\sigma = \dfrac{Q}{4\pi R^2}$ si ottiene $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{Q}{4\pi\varepsilon_0 R^2}$, lo stesso valore trovato con la sfera di Gauss.
* **Nel conduttore il campo ha un salto** sulla superficie: passa da $0$ (dentro) a $k_e \dfrac{Q}{R^2}$ (appena fuori). Nell'isolante invece il campo è **continuo**: le due formule danno lo stesso valore per $r = R$.
* **Schermatura elettrostatica.** Il campo è nullo nella cavità di qualunque conduttore cavo in equilibrio (purché nella cavità non ci siano cariche), anche se il conduttore è carico o immerso in un campo esterno. È il principio della **gabbia di Faraday**.
* **Se $Q < 0$** i moduli sono gli stessi (con $|Q|$ al posto di $Q$), ma il campo è diretto verso il centro.

<h2>Esempio</h2>

Una sfera di raggio $R = 10 \, \text{cm}$ ha una carica $Q = 2{,}0 \, \text{nC}$. Calcolare il campo elettrico a $r_1 = 5{,}0 \, \text{cm}$ e a $r_2 = 20 \, \text{cm}$ dal centro, nel caso in cui la sfera sia conduttrice e nel caso in cui sia isolante e carica in modo uniforme.

**Fuori** ($r_2 = 20 \, \text{cm} > R$) il campo è lo stesso nei due casi:

$$E = k_e \frac{Q}{r_2^2} = 8{,}99 \times 10^9 \cdot \frac{2{,}0 \times 10^{-9}}{(0{,}20)^2} \approx 4{,}5 \times 10^2 \, \text{N/C}$$

**Dentro** ($r_1 = 5{,}0 \, \text{cm} < R$):

* sfera conduttrice: $E = 0$;
* sfera isolante:

$$E = k_e \frac{Q}{R^3} \, r_1 = 8{,}99 \times 10^9 \cdot \frac{2{,}0 \times 10^{-9}}{(0{,}10)^3} \cdot 0{,}050 \approx 9{,}0 \times 10^2 \, \text{N/C}$$

Per confronto, sulla superficie ($r = R$) il campo vale $k_e \dfrac{Q}{R^2} \approx 1{,}8 \times 10^3 \, \text{N/C}$ in entrambi i casi.

[Introduzione al campo elettrico]({{< ref "/pages/pyphysics/electromagnetism/efield_intro" >}} "Introduzione al campo elettrico")

[Campo elettrico di un filo infinito]({{< ref "/pages/pyphysics/electromagnetism/efield_filo" >}} "Campo elettrico di un filo infinito")

[Campo elettrico di un piano infinito]({{< ref "/pages/pyphysics/electromagnetism/efield_piano" >}} "Campo elettrico di un piano infinito")
