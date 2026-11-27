+++
title = "Integrali"
disciplina = 'matematica'
anno = 5
classi = [5]
weight = 40
ripasso = ['/vademecum/matematica/derivate', '/vademecum/matematica/studio-funzione', '/vademecum/fisica/cinematica', '/vademecum/fisica/lavoro-energia']
draft = true
+++

1. Cos'è una primitiva di una funzione? Perché una funzione ha infinite primitive?
    * In che cosa differiscono due primitive della stessa funzione?
1. Cos'è l'integrale indefinito? Quali sono le sue proprietà?
    * Come si verifica se il risultato di un integrale indefinito è corretto?
1. Quali sono gli integrali indefiniti immediati?
    * Come si integra un polinomio?
    * Come si integrano funzioni del tipo $f'(x)\,[f(x)]^n$ e $\dfrac{f'(x)}{f(x)}$?
1. Come si integra con il metodo di sostituzione? E per parti?
1. Come si definisce l'integrale definito? Qual è il suo significato geometrico?
    * Come si approssima l'area sotto un grafico con somme di rettangoli?
    * Perché l'integrale definito può essere negativo?
1. Quali sono le proprietà dell'integrale definito (linearità, additività rispetto all'intervallo)?
1. Cosa afferma il teorema della media integrale? Qual è il suo significato geometrico?
1. Cos'è la funzione integrale? Cosa afferma il teorema fondamentale del calcolo integrale?
    * Come si calcola un integrale definito conoscendo una primitiva?
1. Come si calcola l'area della regione compresa tra il grafico di una funzione e l'asse $x$?
    * Come si procede se la funzione cambia segno nell'intervallo?
1. Come si calcola l'area della regione compresa tra due grafici?
    * Come si trovano gli estremi di integrazione?
1. Come si calcola il volume di un solido di rotazione in casi semplici?
1. Come si usano gli integrali in fisica (spazio percorso dal grafico velocità-tempo, lavoro di una forza variabile, carica dal grafico corrente-tempo)?

{{< formulario >}}
**Primitive e integrale indefinito**

| Relazione | Formula |
|---|---|
| Primitiva (due primitive differiscono per una costante) | $F'(x) = f(x) \qquad \int f(x)\,dx = F(x) + c$ |
| Linearità | $\int [\alpha f(x) + \beta g(x)]\,dx = \alpha \int f(x)\,dx + \beta \int g(x)\,dx$ |

**Integrali immediati**

| Relazione | Formula |
|---|---|
| Potenza ($n \ne -1$) | $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + c$ |
| Reciproco | $\int \dfrac{1}{x}\,dx = \ln \lvert x \rvert + c$ |
| Esponenziale | $\int e^x\,dx = e^x + c \qquad \int a^x\,dx = \dfrac{a^x}{\ln a} + c$ |
| Seno e coseno | $\int \sin x\,dx = -\cos x + c \qquad \int \cos x\,dx = \sin x + c$ |
| Inverso del coseno al quadrato | $\int \dfrac{1}{\cos^2 x}\,dx = \tan x + c$ |
| Potenza di una funzione ($n \ne -1$) | $\int f'(x)\,[f(x)]^n\,dx = \dfrac{[f(x)]^{n+1}}{n+1} + c$ |
| Rapporto $f'/f$ | $\int \dfrac{f'(x)}{f(x)}\,dx = \ln \lvert f(x) \rvert + c$ |
| Esponenziale di una funzione | $\int f'(x)\,e^{f(x)}\,dx = e^{f(x)} + c$ |

**Metodi di integrazione**

| Relazione | Formula |
|---|---|
| Sostituzione $x = g(t)$ | $\int f(x)\,dx = \int f(g(t))\,g'(t)\,dt$ |
| Per parti | $\int f(x)\,g'(x)\,dx = f(x)\,g(x) - \int f'(x)\,g(x)\,dx$ |

**Integrale definito**

| Relazione | Formula |
|---|---|
| Additività e scambio degli estremi | $\int_a^b f\,dx = \int_a^c f\,dx + \int_c^b f\,dx \qquad \int_a^b f\,dx = -\int_b^a f\,dx$ |
| Teorema della media ($f$ continua in $[a, b]$) | $\exists\, z \in [a, b] : \int_a^b f(x)\,dx = (b - a)\,f(z)$ |
| Teorema fondamentale: derivata della funzione integrale ($f$ continua) | $F(x) = \int_a^x f(t)\,dt \implies F'(x) = f(x)$ |
| Calcolo con una primitiva $G$ di $f$ | $\int_a^b f(x)\,dx = [G(x)]_a^b = G(b) - G(a)$ |

**Aree, volumi e fisica**

| Relazione | Formula |
|---|---|
| Area tra il grafico e l'asse $x$ (si spezza l'intervallo dove $f$ cambia segno) | $A = \int_a^b \lvert f(x) \rvert\,dx$ |
| Area tra due grafici con $f(x) \ge g(x)$ (estremi: intersezioni dei grafici) | $A = \int_a^b [f(x) - g(x)]\,dx$ |
| Volume del solido di rotazione attorno all'asse $x$ | $V = \pi \int_a^b [f(x)]^2\,dx$ |
| Spazio percorso, lavoro, carica | $\Delta s = \int_{t_1}^{t_2} v(t)\,dt \qquad L = \int_{x_1}^{x_2} F(x)\,dx \qquad q = \int_{t_1}^{t_2} i(t)\,dt$ |
{{< /formulario >}}
