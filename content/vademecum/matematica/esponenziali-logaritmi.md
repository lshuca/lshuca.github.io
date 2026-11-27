+++
title = "Esponenziali e logaritmi"
disciplina = 'matematica'
anno = 4
classi = [4]
weight = 30
ripasso = ['/vademecum/matematica/funzioni', '/vademecum/matematica/disequazioni', '/vademecum/matematica/equazioni-secondo-grado', '/strumenti/esponenziali-logaritmi']
+++

1. Come si definisce una potenza con esponente razionale? E con esponente reale? Quali proprietà valgono?
    * Perché la base deve essere positiva?
1. Com'è fatto il grafico di $y = a^x$? Cosa cambia tra $a > 1$ e $0 < a < 1$?
    * Qual è il dominio? E il codominio?
    * Perché tutti i grafici passano per il punto $(0, 1)$?
    * Qual è l'asintoto orizzontale?
1. Cos'è il numero $e$? Perché è importante?
1. Come si risolve un'equazione esponenziale elementare? E una disequazione?
    * Perché con $0 < a < 1$ il verso della disequazione si inverte?
    * Come si risolve un'equazione che si riconduce a un'equazione di secondo grado con la sostituzione $t = a^x$?
1. Come si definisce il logaritmo di un numero? Quali sono le condizioni su base e argomento?
    * Quanto valgono $\log_a 1$ e $\log_a a$?
    * Cosa sono il logaritmo decimale e il logaritmo naturale?
1. Quali sono le proprietà dei logaritmi?
    * Perché $\log_a (x + y)$ non è uguale a $\log_a x + \log_a y$?
1. Cosa dice la formula del cambiamento di base? Come si usa con la calcolatrice?
1. Com'è fatto il grafico di $y = \log_a x$? Che relazione ha con quello di $y = a^x$?
    * Qual è il dominio? E il codominio? Qual è l'asintoto verticale?
1. Come si risolve un'equazione logaritmica? E una disequazione?
    * Perché bisogna sempre porre le condizioni di esistenza?
    * Come si risolve un'equazione esponenziale con basi diverse usando i logaritmi?
1. Quali fenomeni si descrivono con funzioni esponenziali (crescita di una popolazione, interesse composto, decadimento radioattivo)?
    * Cosa sono il tempo di dimezzamento e il tempo di raddoppio?
1. Come funziona una scala logaritmica? Dove si usa (decibel, pH, magnitudo dei terremoti)?

{{< formulario >}}
**Potenze ed esponenziali** ($a > 0$)

| Relazione | Formula |
|---|---|
| Esponente razionale, negativo, nullo | $a^{\frac{m}{n}} = \sqrt[n]{a^m} \qquad a^{-x} = \dfrac{1}{a^x} \qquad a^0 = 1$ |
| Proprietà delle potenze | $a^x \cdot a^y = a^{x+y} \qquad \dfrac{a^x}{a^y} = a^{x-y} \qquad (a^x)^y = a^{xy}$ |
| Funzione $y = a^x$ ($a \ne 1$): crescente se $a > 1$, decrescente se $0 < a < 1$; passa per $(0, 1)$ | $D = \mathbb{R} \qquad C = (0, +\infty) \qquad \text{asintoto } y = 0$ |
| Numero di Nepero | $e = \lim_{n \to +\infty} \left(1 + \dfrac{1}{n}\right)^n \approx 2{,}718$ |

**Logaritmi** ($a > 0$, $a \ne 1$, $x > 0$, $y > 0$)

| Relazione | Formula |
|---|---|
| Definizione | $\log_a b = x \iff a^x = b \qquad b > 0$ |
| Valori notevoli | $\log_a 1 = 0 \qquad \log_a a = 1 \qquad a^{\log_a b} = b$ |
| Logaritmo decimale e naturale | $\log x = \log_{10} x \qquad \ln x = \log_e x$ |
| Prodotto e quoziente | $\log_a (xy) = \log_a x + \log_a y \qquad \log_a \dfrac{x}{y} = \log_a x - \log_a y$ |
| Potenza | $\log_a x^n = n \log_a x$ |
| Cambiamento di base | $\log_a b = \dfrac{\log_c b}{\log_c a} = \dfrac{\ln b}{\ln a}$ |
| Funzione $y = \log_a x$, inversa di $y = a^x$ (grafici simmetrici rispetto a $y = x$) | $D = (0, +\infty) \qquad C = \mathbb{R} \qquad \text{asintoto } x = 0$ |

**Equazioni e disequazioni**

| Relazione | Formula |
|---|---|
| Equazioni esponenziali (stessa base; basi diverse con i logaritmi) | $a^{f(x)} = a^{g(x)} \iff f(x) = g(x) \qquad a^x = b \iff x = \log_a b \ \ (b > 0)$ |
| Disequazioni esponenziali | $a > 1:\ a^{f(x)} > a^{g(x)} \iff f(x) > g(x) \qquad 0 < a < 1:\ a^{f(x)} > a^{g(x)} \iff f(x) < g(x)$ |
| Equazioni logaritmiche (C.E.: $f(x) > 0$, $g(x) > 0$) | $\log_a f(x) = \log_a g(x) \iff f(x) = g(x)$ |
| Disequazioni logaritmiche (con le C.E.) | $a > 1:\ \log_a f(x) > \log_a g(x) \iff f(x) > g(x) > 0 \qquad 0 < a < 1:\ \log_a f(x) > \log_a g(x) \iff 0 < f(x) < g(x)$ |

**Applicazioni**

| Relazione | Formula |
|---|---|
| Decadimento con tempo di dimezzamento $T_{1/2}$ | $N(t) = N_0 \left(\dfrac{1}{2}\right)^{t / T_{1/2}}$ |
| Crescita con tempo di raddoppio $T_2$ | $N(t) = N_0 \cdot 2^{t / T_2}$ |
| Interesse composto (tasso $i$, $n$ anni) | $C_n = C_0\,(1 + i)^n$ |
| Scale logaritmiche: decibel e pH | $L = 10 \log \dfrac{I}{I_0} \ \text{dB} \qquad \text{pH} = -\log\,[\text{H}^+]$ |
{{< /formulario >}}
