+++
title = "Esponenziali e logaritmi"
disciplina = 'matematica'
anno = 4
classi = [4]
weight = 20
ripasso = ['/vademecum/matematica/funzioni', '/vademecum/matematica/disequazioni', '/vademecum/matematica/equazioni-secondo-grado', '/strumenti/esponenziali-logaritmi']
+++

1. Come si definisce una potenza con esponente razionale? E con esponente reale? Quali proprietà valgono?
    > Con $a > 0$: $a^{\frac{m}{n}} = \sqrt[n]{a^m}$; con esponente reale $a^x$ si definisce approssimando $x$ con numeri razionali. Valgono $a^x \cdot a^y = a^{x+y}$, $\dfrac{a^x}{a^y} = a^{x-y}$, $(a^x)^y = a^{xy}$.
    * Perché la base deve essere positiva?
        > Con base negativa la potenza non sempre esiste: ad esempio $(-4)^{\frac{1}{2}} = \sqrt{-4}$ non è un numero reale. Con $a > 0$ invece $a^x$ è definita per ogni $x$ reale.
1. Com'è fatto il grafico di $y = a^x$? Cosa cambia tra $a > 1$ e $0 < a < 1$?
    > È una curva tutta sopra l'asse $x$ che passa per $(0, 1)$: se $a > 1$ è crescente e sale sempre più rapidamente, se $0 < a < 1$ è decrescente.
    * Qual è il dominio? E il codominio?
        > Dominio $D = \mathbb{R}$, codominio $C = (0, +\infty)$: $a^x$ è sempre positivo.
    * Perché tutti i grafici passano per il punto $(0, 1)$?
        > Perché $a^0 = 1$ per ogni base $a > 0$.
    * Qual è l'asintoto orizzontale?
        > L'asse $x$, cioè $y = 0$: per $x \to -\infty$ se $a > 1$, per $x \to +\infty$ se $0 < a < 1$.
1. Cos'è il numero $e$? Perché è importante?
    > È il numero di Nepero, $e = \lim_{n \to +\infty} \left(1 + \dfrac{1}{n}\right)^n \approx 2{,}718$, irrazionale. È la base più usata per esponenziali e logaritmi: $y = e^x$ è la funzione esponenziale per eccellenza e il logaritmo in base $e$ si chiama logaritmo naturale, $\ln x$.
1. Come si risolve un'equazione esponenziale elementare? E una disequazione?
    > Si scrivono i due membri come potenze della stessa base e si uguagliano gli esponenti: $a^{f(x)} = a^{g(x)} \iff f(x) = g(x)$. Per la disequazione si confrontano gli esponenti, conservando il verso se $a > 1$ e invertendolo se $0 < a < 1$.
    * Perché con $0 < a < 1$ il verso della disequazione si inverte?
        > Perché per $0 < a < 1$ la funzione $a^x$ è decrescente: a un esponente più grande corrisponde una potenza più piccola.
    * Come si risolve un'equazione che si riconduce a un'equazione di secondo grado con la sostituzione $t = a^x$?
        > Si pone $t = a^x$ con $t > 0$ (ad esempio $4^x = (2^x)^2 = t^2$), si risolve l'equazione di secondo grado in $t$, si scartano le soluzioni $t \le 0$ e si torna a $x$ risolvendo $a^x = t$.
1. Come si definisce il logaritmo di un numero? Quali sono le condizioni su base e argomento?
    > $\log_a b$ è l'esponente da dare alla base $a$ per ottenere $b$: $\log_a b = x \iff a^x = b$. Servono base $a > 0$, $a \ne 1$ e argomento $b > 0$.
    * Quanto valgono $\log_a 1$ e $\log_a a$?
        > $\log_a 1 = 0$ perché $a^0 = 1$; $\log_a a = 1$ perché $a^1 = a$.
    * Cosa sono il logaritmo decimale e il logaritmo naturale?
        > Il logaritmo decimale ha base $10$, $\log x = \log_{10} x$; il logaritmo naturale ha base $e$, $\ln x = \log_e x$.
1. Quali sono le proprietà dei logaritmi?
    > Con $x, y > 0$: $\log_a (xy) = \log_a x + \log_a y$, $\log_a \dfrac{x}{y} = \log_a x - \log_a y$, $\log_a x^n = n \log_a x$.
    * Perché $\log_a (x + y)$ non è uguale a $\log_a x + \log_a y$?
        > Perché il logaritmo trasforma i prodotti in somme, non le somme in somme: ad esempio $\log_{10}(10 + 10) = \log_{10} 20 \approx 1{,}3$, mentre $\log_{10} 10 + \log_{10} 10 = 2$.
1. Cosa dice la formula del cambiamento di base? Come si usa con la calcolatrice?
    > $\log_a b = \dfrac{\log_c b}{\log_c a}$: permette di calcolare un logaritmo in qualsiasi base con i tasti $\ln$ o $\log$ della calcolatrice, ad esempio $\log_2 5 = \dfrac{\ln 5}{\ln 2} \approx 2{,}32$.
1. Com'è fatto il grafico di $y = \log_a x$? Che relazione ha con quello di $y = a^x$?
    > Passa per $(1, 0)$ e sta tutto a destra dell'asse $y$; è crescente se $a > 1$, decrescente se $0 < a < 1$. È l'inversa di $y = a^x$: i due grafici sono simmetrici rispetto alla retta $y = x$.
    * Qual è il dominio? E il codominio? Qual è l'asintoto verticale?
        > Dominio $D = (0, +\infty)$, codominio $C = \mathbb{R}$; l'asintoto verticale è l'asse $y$, $x = 0$.
1. Come si risolve un'equazione logaritmica? E una disequazione?
    > Si pongono le condizioni di esistenza (argomenti positivi), con le proprietà si arriva a $\log_a f(x) = \log_a g(x)$ e si risolve $f(x) = g(x)$, accettando solo le soluzioni che rispettano le C.E. Nelle disequazioni il verso si conserva se $a > 1$ e si inverte se $0 < a < 1$, sempre a sistema con le C.E.
    * Perché bisogna sempre porre le condizioni di esistenza?
        > Perché il logaritmo esiste solo con argomento positivo e i passaggi algebrici possono produrre soluzioni che rendono un argomento negativo o nullo: queste vanno scartate.
    * Come si risolve un'equazione esponenziale con basi diverse usando i logaritmi?
        > Si applica il logaritmo (di solito $\ln$) a entrambi i membri e si usa la proprietà della potenza: $2^x = 3 \implies x = \log_2 3 = \dfrac{\ln 3}{\ln 2}$; con $2^x = 3^{x-1}$ si ottiene $x \ln 2 = (x - 1) \ln 3$, un'equazione di primo grado.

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

{{< /formulario >}}
