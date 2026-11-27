+++
title = "Derivate"
disciplina = 'matematica'
anno = 5
classi = [5]
weight = 20
ripasso = ['/vademecum/matematica/limiti', '/vademecum/matematica/rette', '/vademecum/fisica/cinematica', '/strumenti/derivata']
+++

1. Cos'è il rapporto incrementale? Qual è il suo significato geometrico?
    > È $\dfrac{\Delta y}{\Delta x} = \dfrac{f(x_0 + h) - f(x_0)}{h}$, il rapporto tra l'incremento della funzione e l'incremento $h$ della variabile. Geometricamente è il coefficiente angolare della retta secante il grafico nei punti di ascissa $x_0$ e $x_0 + h$.
1. Come si definisce la derivata di una funzione in un punto? Qual è il suo significato geometrico?
    > È il limite del rapporto incrementale per $h \to 0$, se esiste finito: $f'(x_0) = \lim_{h \to 0} \dfrac{f(x_0 + h) - f(x_0)}{h}$. Geometricamente è il coefficiente angolare della retta tangente al grafico nel punto $(x_0, f(x_0))$.
    * Come si passa dalla retta secante alla retta tangente?
        > Quando $h \to 0$ il secondo punto scorre sul grafico verso il primo e la retta secante ruota fino a diventare, al limite, la retta tangente.
    * Come si scrive l'equazione della retta tangente al grafico in un punto?
        > $y - f(x_0) = f'(x_0)\,(x - x_0)$: è la retta passante per $(x_0, f(x_0))$ con coefficiente angolare $f'(x_0)$.
1. Come si calcola la derivata di una funzione semplice (ad esempio $y = x^2$) usando la definizione?
    > Si scrive il rapporto incrementale e se ne calcola il limite: $\dfrac{(x + h)^2 - x^2}{h} = \dfrac{2xh + h^2}{h} = 2x + h$, che per $h \to 0$ tende a $2x$. Quindi $D\,x^2 = 2x$.
1. Cos'è la funzione derivata? Che differenza c'è tra la derivata in un punto e la funzione derivata?
    > È la funzione $f'(x)$ che associa a ogni $x$ in cui $f$ è derivabile la derivata in quel punto. La derivata in un punto è un numero, la funzione derivata è una funzione.
1. Quali sono le derivate delle funzioni elementari (costante, potenza, radice, esponenziale, logaritmo, seno, coseno)?
    > $D\,k = 0$, $D\,x^n = n\,x^{n-1}$, $D\,\sqrt{x} = \dfrac{1}{2\sqrt{x}}$, $D\,e^x = e^x$, $D \ln x = \dfrac{1}{x}$, $D \sin x = \cos x$, $D \cos x = -\sin x$.
1. Come si derivano somma, prodotto e quoziente di funzioni? E una funzione composta?
    > $D\,[f + g] = f' + g'$, $D\,[f g] = f' g + f g'$, $D\left[\dfrac{f}{g}\right] = \dfrac{f' g - f g'}{g^2}$; per la funzione composta $D\,f(g(x)) = f'(g(x)) \cdot g'(x)$.
    * Perché la derivata di un prodotto non è il prodotto delle derivate?
        > Perché il calcolo con il rapporto incrementale dà $f' g + f g'$, e basta un esempio per vederlo: $x^2 = x \cdot x$ ha derivata $2x$, mentre il prodotto delle derivate darebbe $1 \cdot 1 = 1$.
1. Che relazione c'è tra continuità e derivabilità?
    > Se una funzione è derivabile in un punto, allora è continua in quel punto; il viceversa non vale.
    * Una funzione continua è sempre derivabile? Una funzione derivabile è sempre continua?
        > Una funzione continua non è sempre derivabile: $y = \lvert x \rvert$ è continua in $0$ ma non derivabile. Una funzione derivabile invece è sempre continua.
    * Quali sono i punti di non derivabilità (punti angolosi, cuspidi, flessi a tangente verticale)? Come si riconoscono dal grafico?
        > Punto angoloso: derivata sinistra e destra diverse, almeno una finita (uno spigolo, come $\lvert x \rvert$ in $0$). Cuspide: derivate sinistra e destra infinite di segno opposto (una punta). Flesso a tangente verticale: derivate infinite dello stesso segno (come $\sqrt[3]{x}$ in $0$).
1. Cosa sono le derivate di ordine superiore?
    > Sono le derivate della derivata: $f''$ è la derivata di $f'$, $f'''$ quella di $f''$, e così via. Ad esempio per $f(x) = x^3$: $f'(x) = 3x^2$, $f''(x) = 6x$, $f'''(x) = 6$.
1. Come si trovano i punti in cui la retta tangente è parallela all'asse $x$? O parallela a una retta data?
    > Si impone che il coefficiente angolare della tangente sia quello voluto: $f'(x) = 0$ per la tangente parallela all'asse $x$, $f'(x) = m$ per la tangente parallela alla retta $y = mx + q$. Le soluzioni sono le ascisse dei punti cercati.
1. Cosa affermano i teoremi di Rolle e di Lagrange? Qual è il loro significato geometrico?
    > Rolle: se $f$ è continua in $[a, b]$, derivabile in $(a, b)$ e $f(a) = f(b)$, esiste $c \in (a, b)$ con $f'(c) = 0$, cioè un punto a tangente orizzontale. Lagrange: senza la condizione $f(a) = f(b)$ esiste $c$ con $f'(c) = \dfrac{f(b) - f(a)}{b - a}$, cioè un punto in cui la tangente è parallela alla corda che unisce gli estremi del grafico.
1. Cosa afferma il teorema di De L'Hôpital? Come si usa per calcolare i limiti in forma indeterminata?
    > Se $\lim \dfrac{f(x)}{g(x)}$ è nella forma $\dfrac{0}{0}$ o $\dfrac{\infty}{\infty}$, si derivano separatamente numeratore e denominatore: se $\lim \dfrac{f'(x)}{g'(x)}$ esiste, è uguale al limite cercato. Ad esempio $\lim_{x \to 0} \dfrac{e^x - 1}{x} = \lim_{x \to 0} \dfrac{e^x}{1} = 1$.
1. Come si usa la derivata in fisica (velocità, accelerazione, intensità di corrente, forza elettromotrice indotta)?
    > La derivata misura la rapidità con cui una grandezza varia nel tempo: $v = \dfrac{ds}{dt}$, $a = \dfrac{dv}{dt}$, $i = \dfrac{dq}{dt}$, $\mathcal{E} = -\dfrac{d\Phi}{dt}$ (legge di Faraday-Neumann-Lenz).
    * Come si legge la velocità istantanea dal grafico spazio-tempo?
        > È il coefficiente angolare della retta tangente al grafico spazio-tempo nell'istante considerato: più la tangente è ripida, maggiore è la velocità; se è orizzontale, in quell'istante il corpo è fermo.

{{< formulario >}}
**Definizione e retta tangente**

| Relazione | Formula |
|---|---|
| Rapporto incrementale (coefficiente angolare della secante) | $\dfrac{\Delta y}{\Delta x} = \dfrac{f(x_0 + h) - f(x_0)}{h}$ |
| Derivata in $x_0$ (coefficiente angolare della tangente) | $f'(x_0) = \lim_{h \to 0} \dfrac{f(x_0 + h) - f(x_0)}{h}$ |
| Retta tangente in $(x_0, f(x_0))$ | $y - f(x_0) = f'(x_0)\,(x - x_0)$ |
| Tangente parallela all'asse $x$; parallela alla retta $y = mx + q$ | $f'(x) = 0 \qquad f'(x) = m$ |

**Derivate elementari**

| Relazione | Formula |
|---|---|
| Costante | $D\,k = 0$ |
| Potenza ($n \in \mathbb{R}$) | $D\,x^n = n\,x^{n-1}$ |
| Radice quadrata ($x > 0$) | $D\,\sqrt{x} = \dfrac{1}{2\sqrt{x}}$ |
| Esponenziale | $D\,e^x = e^x \qquad D\,a^x = a^x \ln a$ |
| Logaritmo ($x > 0$) | $D \ln x = \dfrac{1}{x} \qquad D \log_a x = \dfrac{1}{x \ln a}$ |
| Seno e coseno | $D \sin x = \cos x \qquad D \cos x = -\sin x$ |
| Tangente | $D \tan x = \dfrac{1}{\cos^2 x} = 1 + \tan^2 x$ |

**Regole di derivazione**

| Relazione | Formula |
|---|---|
| Somma e prodotto per una costante | $D\,[f + g] = f' + g' \qquad D\,[k f] = k f'$ |
| Prodotto | $D\,[f g] = f' g + f g'$ |
| Quoziente | $D\left[\dfrac{f}{g}\right] = \dfrac{f' g - f g'}{g^2}$ |
| Funzione composta | $D\,f(g(x)) = f'(g(x)) \cdot g'(x)$ |

**Teoremi e applicazioni**

| Relazione | Formula |
|---|---|
| Rolle: $f$ continua in $[a, b]$, derivabile in $(a, b)$, $f(a) = f(b)$ | $\exists\, c \in (a, b) : f'(c) = 0$ |
| Lagrange: $f$ continua in $[a, b]$, derivabile in $(a, b)$ | $\exists\, c \in (a, b) : f'(c) = \dfrac{f(b) - f(a)}{b - a}$ |
| De L'Hôpital: forma $\dfrac{0}{0}$ o $\dfrac{\infty}{\infty}$, se il secondo limite esiste | $\lim_{x \to x_0} \dfrac{f(x)}{g(x)} = \lim_{x \to x_0} \dfrac{f'(x)}{g'(x)}$ |
| Velocità, accelerazione, corrente, f.e.m. indotta | $v = \dfrac{ds}{dt} \qquad a = \dfrac{dv}{dt} \qquad i = \dfrac{dq}{dt} \qquad \mathcal{E} = -\dfrac{d\Phi}{dt}$ |
{{< /formulario >}}
