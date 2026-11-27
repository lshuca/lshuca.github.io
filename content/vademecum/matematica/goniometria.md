+++
title = "Goniometria"
disciplina = 'matematica'
anno = 4
classi = [4, 5]
weight = 40
ripasso = ['/vademecum/matematica/circonferenza', '/vademecum/matematica/funzioni', '/vademecum/fisica/vettori', '/pages/pyphysics/vectors/vec_goniometry', '/pages/pyphysics/vectors/vec_scomp', '/strumenti/funzioni-goniometriche']
+++

1. Come si misura un angolo in gradi e in radianti? Come si passa da una misura all'altra?
    * Perché un angolo giro misura $2\pi$ radianti?
    * Come si calcola la lunghezza di un arco conoscendo raggio e angolo in radianti?
1. Cos'è la circonferenza goniometrica? Cosa sono gli angoli orientati?
1. Come si definiscono seno, coseno e tangente sulla circonferenza goniometrica?
    * Qual è la relazione fondamentale tra seno e coseno?
    * Come si ricava la tangente da seno e coseno? Quando non è definita?
    * Tra quali valori variano seno e coseno? E la tangente?
    * Che significato ha la tangente per il coefficiente angolare di una retta?
1. Come si ricavano tutte le funzioni goniometriche di un angolo conoscendone una sola e il quadrante?
1. Quanto valgono seno, coseno e tangente degli angoli $0$, $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$?
    * Come si ricavano questi valori dal triangolo equilatero e dal quadrato?
1. Cosa sono gli angoli associati? Come si usano per ridursi al primo quadrante?
1. Come sono fatti i grafici di $\sin x$, $\cos x$ e $\tan x$?
    * Qual è il loro periodo? Quali sono pari e quali dispari?
    * Come cambia il grafico di $y = A \sin(\omega x)$ al variare di $A$ e $\omega$?
1. Quali sono le formule di addizione e sottrazione? E quelle di duplicazione?
1. Come si risolvono le equazioni goniometriche elementari $\sin x = a$, $\cos x = a$, $\tan x = a$?
    * Perché le soluzioni sono infinite? Come si scrivono?
    * Per quali valori di $a$ le equazioni $\sin x = a$ e $\cos x = a$ non hanno soluzione?
1. Come si risolvono le equazioni riconducibili a elementari (di secondo grado in $\sin x$ o in $\cos x$, lineari)?
1. Come si risolvono le disequazioni goniometriche elementari?
    * Come si usa la circonferenza goniometrica per individuare gli intervalli di soluzione?
1. Come si risolve un triangolo rettangolo con la trigonometria? Cosa affermano i teoremi dei seni e del coseno?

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

**Triangoli**

| Relazione | Formula |
|---|---|
| Triangolo rettangolo (ipotenusa $a$, cateto $b$ opposto all'angolo $\beta$, cateto $c$ adiacente) | $b = a\sin\beta \qquad c = a\cos\beta \qquad b = c\tan\beta$ |
| Teorema dei seni | $\dfrac{a}{\sin\alpha} = \dfrac{b}{\sin\beta} = \dfrac{c}{\sin\gamma}$ |
| Teorema del coseno | $a^2 = b^2 + c^2 - 2bc\cos\alpha$ |
{{< /formulario >}}
