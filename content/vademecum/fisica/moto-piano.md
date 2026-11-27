+++
title = "Moto parabolico e moto circolare"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 10
ripasso = ['/vademecum/fisica/vettori', '/vademecum/fisica/cinematica', '/vademecum/matematica/parabola', '/pages/pyphysics/vectors/vec_scomp', '/strumenti/moto-parabolico', '/strumenti/moto-armonico']
+++

1. Come si descrive un moto nel piano con i vettori posizione, spostamento, velocità e accelerazione?
    > La posizione è il vettore $\vec r$ dall'origine al corpo; lo spostamento è $\Delta\vec r = \vec r_f - \vec r_i$. La velocità media è $\vec v_m = \dfrac{\Delta\vec r}{\Delta t}$ e l'accelerazione media $\vec a_m = \dfrac{\Delta\vec v}{\Delta t}$; ogni vettore si studia tramite le sue componenti $x$ e $y$.
1. Come si compongono due moti? Come si sommano due velocità (ad esempio una barca che attraversa un fiume)?
    > I due moti avvengono contemporaneamente e in modo indipendente: posizioni e velocità si sommano come vettori. Per la barca $\vec v_{\text{barca/terra}} = \vec v_{\text{barca/acqua}} + \vec v_{\text{acqua/terra}}$; se le due velocità sono perpendicolari il modulo si trova con Pitagora.
1. Perché il moto di un proiettile si può studiare come composizione di due moti? Quali?
    > Perché l'unica accelerazione è $g$, verticale: lungo $x$ non c'è accelerazione e i due moti sono indipendenti. Lungo $x$ il moto è rettilineo uniforme, lungo $y$ è uniformemente accelerato con accelerazione $-g$.
    * Quali sono le equazioni del moto lungo $x$ e lungo $y$?
        > Lungo $x$: $x(t) = v_{0x}\,t$. Lungo $y$: $y(t) = v_{0y}\,t - \dfrac{1}{2}\,g\,t^2$ e $v_y(t) = v_{0y} - g\,t$.
    * Come si scompone la velocità iniziale lungo gli assi?
        > Con la trigonometria, se $\theta$ è l'angolo di lancio sull'orizzontale: $v_{0x} = v_0\cos\theta$ e $v_{0y} = v_0\sin\theta$.
1. Come si ricava l'equazione della traiettoria? Perché è una parabola?
    > Si ricava $t = \dfrac{x}{v_{0x}}$ dalla legge lungo $x$ e lo si sostituisce in $y(t)$: si ottiene $y = \tan\theta \cdot x - \dfrac{g}{2\,v_0^2\cos^2\theta}\,x^2$. È una parabola perché $y$ è un polinomio di secondo grado in $x$ (con concavità verso il basso).
1. Come si calcolano il tempo di volo, la gittata e l'altezza massima?
    > Il tempo di volo si trova imponendo $y = 0$: $t_v = \dfrac{2\,v_0\sin\theta}{g}$. La gittata è $G = v_{0x}\,t_v = \dfrac{v_0^2\sin(2\theta)}{g}$; l'altezza massima si ha quando $v_y = 0$: $h_{\max} = \dfrac{v_0^2\sin^2\theta}{2g}$.
    * Per quale angolo di lancio la gittata è massima?
        > Per $\theta = 45^\circ$, perché $\sin(2\theta)$ vale al massimo 1 quando $2\theta = 90^\circ$; allora $G_{\max} = \dfrac{v_0^2}{g}$.
    * Perché due angoli complementari danno la stessa gittata?
        > Se $\theta_2 = 90^\circ - \theta_1$, allora $\sin(2\theta_2) = \sin(180^\circ - 2\theta_1) = \sin(2\theta_1)$: la formula della gittata dà lo stesso valore (es. $30^\circ$ e $60^\circ$).
1. Come si risolve il caso di un corpo lanciato orizzontalmente da un'altezza $h$?
    > Si mette l'origine a terra sotto il punto di lancio: lungo $x$ moto uniforme con $v_0$, lungo $y$ caduta libera da ferma. Il tempo di caduta è $t = \sqrt{\dfrac{2h}{g}}$ e la distanza orizzontale $x_{\text{max}} = v_0\,t$.
    * Arriva prima a terra un corpo lanciato orizzontalmente o uno lasciato cadere dalla stessa altezza?
        > Arrivano insieme: il moto verticale è lo stesso (velocità verticale iniziale nulla e accelerazione $g$) e non dipende dalla velocità orizzontale.
1. Quanto vale la velocità di un proiettile nel punto più alto della traiettoria? E l'accelerazione?
    > Nel punto più alto $v_y = 0$, quindi la velocità è orizzontale e vale $v_{0x} = v_0\cos\theta$ (non è zero). L'accelerazione è sempre $g$, verticale verso il basso.
1. Cosa sono periodo e frequenza di un moto circolare uniforme? Come sono legati? Quali sono le loro unità di misura?
    > Il periodo $T$ è il tempo per compiere un giro completo e si misura in secondi; la frequenza $f$ è il numero di giri al secondo e si misura in hertz ($\text{Hz} = \text{s}^{-1}$). Sono l'uno l'inverso dell'altra: $f = \dfrac{1}{T}$.
1. Come si definiscono velocità tangenziale e velocità angolare? Che relazione c'è tra le due?
    > La velocità tangenziale è l'arco percorso diviso il tempo, $v = \dfrac{2\pi r}{T}$, ed è tangente alla circonferenza; la velocità angolare è l'angolo descritto diviso il tempo, $\omega = \dfrac{2\pi}{T}$, in rad/s. Sono legate da $v = \omega\,r$.
    * Come si misura un angolo in radianti?
        > Come rapporto tra l'arco $\ell$ e il raggio $r$: $\theta = \dfrac{\ell}{r}$. Un giro completo vale $2\pi\ \text{rad} = 360^\circ$.
1. Perché nel moto circolare uniforme c'è un'accelerazione anche se il modulo della velocità non cambia?
    > Perché la velocità è un vettore e la sua direzione cambia continuamente: una variazione di direzione è comunque una variazione di velocità, quindi c'è un'accelerazione.
    * Com'è diretta l'accelerazione centripeta e quanto vale?
        > È diretta in ogni istante verso il centro della circonferenza (perpendicolare alla velocità) e vale $a_c = \dfrac{v^2}{r} = \omega^2 r$.

{{< formulario >}}
**Moto nel piano e composizione dei moti**

| Relazione | Formula |
|---|---|
| Velocità media e accelerazione media | $\vec v_m = \dfrac{\Delta\vec r}{\Delta t} \qquad \vec a_m = \dfrac{\Delta\vec v}{\Delta t}$ |
| Composizione delle velocità (barca sul fiume) | $\vec v_{\text{barca/terra}} = \vec v_{\text{barca/acqua}} + \vec v_{\text{acqua/terra}}$ |

**Moto del proiettile (lancio dal suolo con angolo $\theta$, asse $y$ verso l'alto)**

| Relazione | Formula |
|---|---|
| Componenti della velocità iniziale | $v_{0x} = v_0\cos\theta \qquad v_{0y} = v_0\sin\theta$ |
| Lungo $x$: moto rettilineo uniforme | $x(t) = v_{0x}\,t \qquad v_x = v_{0x}$ |
| Lungo $y$: moto uniformemente accelerato | $y(t) = v_{0y}\,t - \dfrac{1}{2}\,g\,t^2 \qquad v_y(t) = v_{0y} - g\,t \qquad g = 9{,}81\ \text{m/s}^2$ |
| Equazione della traiettoria (parabola) | $y = \tan\theta \cdot x - \dfrac{g}{2\,v_0^2\cos^2\theta}\,x^2$ |
| Tempo di volo | $t_v = \dfrac{2\,v_0\sin\theta}{g}$ |
| Gittata (massima per $\theta = 45^\circ$) | $G = \dfrac{v_0^2 \sin(2\theta)}{g} \qquad G_{\max} = \dfrac{v_0^2}{g}$ |
| Altezza massima | $h_{\max} = \dfrac{v_0^2 \sin^2\theta}{2g}$ |
| Lancio orizzontale da un'altezza $h$ | $t = \sqrt{\dfrac{2h}{g}} \qquad x_{\text{max}} = v_0\sqrt{\dfrac{2h}{g}}$ |

**Moto circolare uniforme**

| Relazione | Formula |
|---|---|
| Periodo e frequenza | $f = \dfrac{1}{T} \quad [\text{s}],\ [\text{Hz} = \text{s}^{-1}]$ |
| Angolo in radianti (arco $\ell$, raggio $r$) | $\theta = \dfrac{\ell}{r} \qquad 360^\circ = 2\pi\ \text{rad}$ |
| Velocità tangenziale e velocità angolare | $v = \dfrac{2\pi r}{T} \qquad \omega = \dfrac{2\pi}{T} = 2\pi f \quad [\text{rad/s}] \qquad v = \omega\,r$ |
| Accelerazione centripeta (diretta verso il centro) | $a_c = \dfrac{v^2}{r} = \omega^2 r$ |
{{< /formulario >}}
