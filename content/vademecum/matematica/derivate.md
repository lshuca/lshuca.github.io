+++
title = "Derivate"
disciplina = 'matematica'
anno = 5
classi = [5]
weight = 20
ripasso = ['/vademecum/matematica/limiti', '/vademecum/matematica/rette', '/vademecum/fisica/cinematica', '/strumenti/derivata']
+++

1. Cos'è il rapporto incrementale? Qual è il suo significato geometrico?
1. Come si definisce la derivata di una funzione in un punto? Qual è il suo significato geometrico?
    * Come si passa dalla retta secante alla retta tangente?
    * Come si scrive l'equazione della retta tangente al grafico in un punto?
1. Come si calcola la derivata di una funzione semplice (ad esempio $y = x^2$) usando la definizione?
1. Cos'è la funzione derivata? Che differenza c'è tra la derivata in un punto e la funzione derivata?
1. Quali sono le derivate delle funzioni elementari (costante, potenza, radice, esponenziale, logaritmo, seno, coseno)?
1. Come si derivano somma, prodotto e quoziente di funzioni? E una funzione composta?
    * Perché la derivata di un prodotto non è il prodotto delle derivate?
1. Che relazione c'è tra continuità e derivabilità?
    * Una funzione continua è sempre derivabile? Una funzione derivabile è sempre continua?
    * Quali sono i punti di non derivabilità (punti angolosi, cuspidi, flessi a tangente verticale)? Come si riconoscono dal grafico?
1. Cosa sono le derivate di ordine superiore?
1. Come si trovano i punti in cui la retta tangente è parallela all'asse $x$? O parallela a una retta data?
1. Cosa affermano i teoremi di Rolle e di Lagrange? Qual è il loro significato geometrico?
1. Cosa afferma il teorema di De L'Hôpital? Come si usa per calcolare i limiti in forma indeterminata?
1. Come si usa la derivata in fisica (velocità, accelerazione, intensità di corrente, forza elettromotrice indotta)?
    * Come si legge la velocità istantanea dal grafico spazio-tempo?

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
