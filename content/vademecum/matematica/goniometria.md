+++
title = "Goniometria"
disciplina = 'matematica'
anno = 4
classi = [4]
weight = 30
ripasso = ['/vademecum/matematica/circonferenza', '/vademecum/matematica/funzioni', '/vademecum/fisica/vettori', '/pages/pyphysics/vectors/vec_goniometry', '/pages/pyphysics/vectors/vec_scomp', '/strumenti/funzioni-goniometriche']
+++

1. Come si misura un angolo in gradi e in radianti? Come si passa da una misura all'altra?
    > In gradi l'angolo giro vale $360^\circ$; in radianti un angolo è il rapporto tra la lunghezza dell'arco che sottende e il raggio. Si passa da una misura all'altra con la proporzione $\dfrac{\alpha_{\text{rad}}}{\pi} = \dfrac{\alpha^\circ}{180^\circ}$.
    * Perché un angolo giro misura $2\pi$ radianti?
        > Perché la misura in radianti è arco diviso raggio e per l'angolo giro l'arco è l'intera circonferenza: $\dfrac{2\pi r}{r} = 2\pi$.
    * Come si calcola la lunghezza di un arco conoscendo raggio e angolo in radianti?
        > Con $\ell = r\,\alpha$, dove $\alpha$ è in radianti.
1. Cos'è la circonferenza goniometrica? Cosa sono gli angoli orientati?
    > È la circonferenza con centro nell'origine e raggio $1$. Un angolo orientato ha il primo lato sul semiasse positivo delle $x$ ed è positivo se percorso in senso antiorario, negativo se in senso orario.
1. Come si definiscono seno, coseno e tangente sulla circonferenza goniometrica?
    > Detto $P$ il punto in cui il secondo lato dell'angolo $\alpha$ incontra la circonferenza goniometrica, $\cos\alpha$ è l'ascissa di $P$ e $\sin\alpha$ è la sua ordinata; la tangente è $\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha}$ (l'ordinata del punto in cui il secondo lato incontra la retta $x = 1$).
    * Qual è la relazione fondamentale tra seno e coseno?
        > $\sin^2\alpha + \cos^2\alpha = 1$: è il teorema di Pitagora nel triangolo rettangolo che ha per ipotenusa il raggio unitario.
    * Come si ricava la tangente da seno e coseno? Quando non è definita?
        > $\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha}$; non è definita dove $\cos\alpha = 0$, cioè per $\alpha = \dfrac{\pi}{2} + k\pi$.
    * Tra quali valori variano seno e coseno? E la tangente?
        > Seno e coseno sono compresi tra $-1$ e $1$; la tangente può assumere qualsiasi valore reale.
    * Che significato ha la tangente per il coefficiente angolare di una retta?
        > Il coefficiente angolare di una retta è la tangente dell'angolo che la retta forma con il semiasse positivo delle $x$: $m = \tan\alpha$.
1. Come si ricavano tutte le funzioni goniometriche di un angolo conoscendone una sola e il quadrante?
    > Con la relazione fondamentale si ricava l'altra tra seno e coseno, ad esempio $\cos\alpha = \pm\sqrt{1 - \sin^2\alpha}$, scegliendo il segno in base al quadrante; poi si calcola $\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha}$.
1. Quanto valgono seno, coseno e tangente degli angoli $0$, $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$?
    > Seno, coseno, tangente: per $0$ valgono $0$, $1$, $0$; per $\dfrac{\pi}{6}$ valgono $\dfrac{1}{2}$, $\dfrac{\sqrt{3}}{2}$, $\dfrac{\sqrt{3}}{3}$; per $\dfrac{\pi}{4}$ valgono $\dfrac{\sqrt{2}}{2}$, $\dfrac{\sqrt{2}}{2}$, $1$; per $\dfrac{\pi}{3}$ valgono $\dfrac{\sqrt{3}}{2}$, $\dfrac{1}{2}$, $\sqrt{3}$; per $\dfrac{\pi}{2}$ valgono $1$, $0$ e la tangente non è definita.
    * Come si ricavano questi valori dal triangolo equilatero e dal quadrato?
        > La diagonale di un quadrato forma angoli di $45^\circ$: se la diagonale vale $1$, i lati valgono $\dfrac{\sqrt{2}}{2}$. L'altezza di un triangolo equilatero di lato $1$ lo divide in due triangoli con angoli di $30^\circ$ e $60^\circ$ e cateti $\dfrac{1}{2}$ e $\dfrac{\sqrt{3}}{2}$.
1. Cosa sono gli angoli associati? Come si usano per ridursi al primo quadrante?
    > Sono angoli come $-\alpha$, $\pi - \alpha$, $\pi + \alpha$, $\dfrac{\pi}{2} - \alpha$, le cui funzioni goniometriche sono uguali od opposte a quelle di $\alpha$ (o con seno e coseno scambiati). Servono a ricondurre un angolo qualsiasi al primo quadrante: ad esempio $\sin\dfrac{5\pi}{6} = \sin\left(\pi - \dfrac{\pi}{6}\right) = \dfrac{1}{2}$.
1. Come sono fatti i grafici di $\sin x$, $\cos x$ e $\tan x$?
    > Seno e coseno sono onde (sinusoidi) che oscillano tra $-1$ e $1$; il grafico del coseno è quello del seno traslato di $\dfrac{\pi}{2}$ verso sinistra. La tangente è formata da rami crescenti separati dagli asintoti verticali $x = \dfrac{\pi}{2} + k\pi$.
    * Qual è il loro periodo? Quali sono pari e quali dispari?
        > Seno e coseno hanno periodo $2\pi$, la tangente $\pi$. Il coseno è pari, seno e tangente sono dispari.
    * Come cambia il grafico di $y = A \sin(\omega x)$ al variare di $A$ e $\omega$?
        > $\lvert A \rvert$ è l'ampiezza: il grafico oscilla tra $-\lvert A \rvert$ e $\lvert A \rvert$. $\omega$ cambia il periodo, $T = \dfrac{2\pi}{\lvert \omega \rvert}$: più $\omega$ è grande, più le oscillazioni sono fitte.
1. Quali sono le formule di addizione e sottrazione? E quelle di duplicazione?
    > Addizione e sottrazione: $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$ e $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$. Duplicazione: $\sin 2\alpha = 2\sin\alpha\cos\alpha$ e $\cos 2\alpha = \cos^2\alpha - \sin^2\alpha$.
1. Come si risolvono le equazioni goniometriche elementari $\sin x = a$, $\cos x = a$, $\tan x = a$?
    > Si trova un angolo $\alpha$ con quel valore (dai valori notevoli o con la calcolatrice) e si scrivono tutte le soluzioni: per $\sin x = a$, $x = \alpha + 2k\pi \lor x = \pi - \alpha + 2k\pi$; per $\cos x = a$, $x = \pm\alpha + 2k\pi$; per $\tan x = a$, $x = \alpha + k\pi$.
    * Perché le soluzioni sono infinite? Come si scrivono?
        > Perché le funzioni goniometriche sono periodiche: ogni soluzione si ripete a ogni periodo. Si scrivono aggiungendo $2k\pi$ (o $k\pi$ per la tangente), con $k \in \mathbb{Z}$.
    * Per quali valori di $a$ le equazioni $\sin x = a$ e $\cos x = a$ non hanno soluzione?
        > Per $\lvert a \rvert > 1$, perché seno e coseno sono sempre compresi tra $-1$ e $1$.
1. Come si risolvono le equazioni riconducibili a elementari (di secondo grado in $\sin x$ o in $\cos x$, lineari)?
    > Quelle di secondo grado si risolvono con la sostituzione $t = \sin x$ (o $t = \cos x$): si risolve in $t$, si scartano le soluzioni con $\lvert t \rvert > 1$ e si risolvono le elementari. Le lineari $a\sin x + b\cos x = c$ si risolvono ad esempio a sistema con $\sin^2 x + \cos^2 x = 1$; se $c = 0$ si divide per $\cos x$ e si ottiene un'equazione in $\tan x$.
1. Come si risolvono le disequazioni goniometriche elementari?
    > Si risolve l'equazione associata per trovare gli estremi degli intervalli, si individuano gli archi in cui la disuguaglianza è vera e si aggiunge il periodo: ad esempio $\sin x > \dfrac{1}{2}$ per $\dfrac{\pi}{6} + 2k\pi < x < \dfrac{5\pi}{6} + 2k\pi$.
    * Come si usa la circonferenza goniometrica per individuare gli intervalli di soluzione?
        > Si traccia la retta $y = a$ (per il seno) o $x = a$ (per il coseno) e si evidenziano gli archi della circonferenza in cui l'ordinata (o l'ascissa) del punto soddisfa la disequazione; gli estremi si leggono percorrendo la circonferenza in senso antiorario.

{{< formulario >}}
**Angoli e funzioni goniometriche**

| Relazione | Formula |
|---|---|
| Da gradi a radianti | $\dfrac{\alpha_{\text{rad}}}{\pi} = \dfrac{\alpha^\circ}{180^\circ} \qquad 360^\circ = 2\pi$ |
| Lunghezza di un arco ($\alpha$ in radianti) | $\ell = r\,\alpha$ |
| Relazione fondamentale | $\sin^2\alpha + \cos^2\alpha = 1$ |
| Tangente | $\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha} \qquad \alpha \ne \dfrac{\pi}{2} + k\pi$ |
| Valori assunti | $-1 \le \sin\alpha \le 1 \qquad -1 \le \cos\alpha \le 1 \qquad \tan\alpha \in \mathbb{R}$ |
| Coefficiente angolare di una retta inclinata di $\alpha$ sull'asse $x$ | $m = \tan\alpha$ |
| Coseno dal seno (il segno dipende dal quadrante) | $\cos\alpha = \pm\sqrt{1 - \sin^2\alpha}$ |

**Valori notevoli**

| Relazione | Formula |
|---|---|
| $\alpha = 0$ | $\sin\alpha = 0 \qquad \cos\alpha = 1 \qquad \tan\alpha = 0$ |
| $\alpha = \dfrac{\pi}{6}$ ($30^\circ$) | $\sin\alpha = \dfrac{1}{2} \qquad \cos\alpha = \dfrac{\sqrt{3}}{2} \qquad \tan\alpha = \dfrac{\sqrt{3}}{3}$ |
| $\alpha = \dfrac{\pi}{4}$ ($45^\circ$) | $\sin\alpha = \dfrac{\sqrt{2}}{2} \qquad \cos\alpha = \dfrac{\sqrt{2}}{2} \qquad \tan\alpha = 1$ |
| $\alpha = \dfrac{\pi}{3}$ ($60^\circ$) | $\sin\alpha = \dfrac{\sqrt{3}}{2} \qquad \cos\alpha = \dfrac{1}{2} \qquad \tan\alpha = \sqrt{3}$ |
| $\alpha = \dfrac{\pi}{2}$ ($90^\circ$) | $\sin\alpha = 1 \qquad \cos\alpha = 0 \qquad \tan\alpha \ \text{non definita}$ |

**Angoli associati e grafici**

| Relazione | Formula |
|---|---|
| Angoli opposti (coseno pari, seno e tangente dispari) | $\sin(-\alpha) = -\sin\alpha \qquad \cos(-\alpha) = \cos\alpha \qquad \tan(-\alpha) = -\tan\alpha$ |
| Angoli supplementari | $\sin(\pi - \alpha) = \sin\alpha \qquad \cos(\pi - \alpha) = -\cos\alpha \qquad \tan(\pi - \alpha) = -\tan\alpha$ |
| Angoli che differiscono di $\pi$ | $\sin(\pi + \alpha) = -\sin\alpha \qquad \cos(\pi + \alpha) = -\cos\alpha \qquad \tan(\pi + \alpha) = \tan\alpha$ |
| Angoli complementari | $\sin\left(\dfrac{\pi}{2} - \alpha\right) = \cos\alpha \qquad \cos\left(\dfrac{\pi}{2} - \alpha\right) = \sin\alpha$ |
| Periodicità ($k \in \mathbb{Z}$) | $\sin(\alpha + 2k\pi) = \sin\alpha \qquad \cos(\alpha + 2k\pi) = \cos\alpha \qquad \tan(\alpha + k\pi) = \tan\alpha$ |
| $y = A \sin(\omega x)$: ampiezza e periodo | $\lvert A \rvert \qquad T = \dfrac{2\pi}{\lvert \omega \rvert}$ |

**Formule di addizione e duplicazione**

| Relazione | Formula |
|---|---|
| Seno | $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$ |
| Coseno | $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$ |
| Tangente | $\tan(\alpha \pm \beta) = \dfrac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}$ |
| Duplicazione | $\sin 2\alpha = 2\sin\alpha\cos\alpha \qquad \cos 2\alpha = \cos^2\alpha - \sin^2\alpha \qquad \tan 2\alpha = \dfrac{2\tan\alpha}{1 - \tan^2\alpha}$ |

**Equazioni elementari** ($k \in \mathbb{Z}$)

| Relazione | Formula |
|---|---|
| $\sin x = a$ con $-1 \le a \le 1$ e $\sin\alpha = a$ (impossibile se $\lvert a \rvert > 1$) | $x = \alpha + 2k\pi \ \lor \ x = \pi - \alpha + 2k\pi$ |
| $\cos x = a$ con $-1 \le a \le 1$ e $\cos\alpha = a$ (impossibile se $\lvert a \rvert > 1$) | $x = \pm\alpha + 2k\pi$ |
| $\tan x = a$ con $a \in \mathbb{R}$ e $\tan\alpha = a$ | $x = \alpha + k\pi$ |

{{< /formulario >}}
