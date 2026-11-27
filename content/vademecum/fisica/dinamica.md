+++
title = "Principi della dinamica"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 10
ripasso = ['/vademecum/fisica/forze-equilibrio', '/vademecum/fisica/vettori', '/vademecum/fisica/cinematica', '/vademecum/fisica/moto-piano', '/pages/pyphysics/equilibrium/intro_forces', '/pages/pyphysics/equilibrium/eq_piano_inclinato']
+++

1. Cosa afferma il primo principio della dinamica? Cos'è un sistema di riferimento inerziale?
    * Perché il primo principio si chiama anche principio d'inerzia?
    * Un corpo che si muove di moto rettilineo uniforme è soggetto a forze?
1. Cosa afferma il secondo principio? Come si definisce la massa inerziale?
    * Qual è l'unità di misura della forza nel SI? Come si esprime in unità fondamentali?
    * Perché nel secondo principio compare la forza risultante e non una singola forza?
1. Che differenza c'è tra massa e peso? Come cambia il peso di un corpo sulla Luna?
1. Cosa afferma il terzo principio? Perché azione e reazione non si annullano?
1. Che differenza c'è tra statica e dinamica? In quale caso particolare il secondo principio si riduce alla condizione di equilibrio?
1. Come si imposta un problema di dinamica?
    * Come si disegna il diagramma di corpo libero?
    * Come si sceglie il sistema di assi più comodo?
    * Come si scrive il secondo principio lungo gli assi?
1. Perché tutti i corpi, trascurando l'attrito dell'aria, cadono con la stessa accelerazione?
1. Come si muove un corpo su un piano inclinato, con e senza attrito?
    * Come si calcola l'accelerazione lungo il piano?
    * Che differenza c'è tra attrito statico e attrito dinamico?
1. Come si studia il moto di due corpi collegati da una fune (ad esempio con una carrucola)?
    * Perché i due corpi hanno la stessa accelerazione in modulo?
1. Qual è la forza centripeta nel moto circolare uniforme? Da cosa può essere fornita?
    * Chi fornisce la forza centripeta a un'auto in curva? E alla Luna che orbita intorno alla Terra?
1. Cosa sono i sistemi di riferimento non inerziali? Cos'è una forza apparente?
    * Cosa misura una bilancia in un ascensore che accelera verso l'alto?

{{< formulario >}}
**Principi della dinamica**

| Relazione | Formula |
|---|---|
| Primo principio (sistema inerziale) | $\vec F_{\text{tot}} = \vec 0 \iff \vec v = \text{costante}$ |
| Secondo principio | $\vec F_{\text{tot}} = m\,\vec a$ |
| Secondo principio lungo gli assi | $F_{\text{tot},x} = m\,a_x \qquad F_{\text{tot},y} = m\,a_y$ |
| Unità di misura della forza | $1\ \text{N} = 1\ \text{kg} \cdot \text{m/s}^2$ |
| Terzo principio (forze su corpi diversi) | $\vec F_{A \to B} = -\vec F_{B \to A}$ |

**Forze**

| Relazione | Formula |
|---|---|
| Peso | $P = m\,g \qquad g = 9{,}81\ \text{m/s}^2$ (Terra) $\qquad g_L = 1{,}62\ \text{m/s}^2$ (Luna) |
| Attrito statico (massimo) | $F_s \le \mu_s\,F_\perp$ |
| Attrito dinamico | $F_d = \mu_d\,F_\perp$ |
| Forza centripeta (moto circolare uniforme) | $F_c = m\,\dfrac{v^2}{r} = m\,\omega^2 r$ |

**Applicazioni**

| Relazione | Formula |
|---|---|
| Piano inclinato di angolo $\alpha$, senza attrito | $a = g \sin\alpha$ |
| Piano inclinato con attrito dinamico (corpo in discesa) | $a = g\,(\sin\alpha - \mu_d \cos\alpha)$ |
| Corpo $m_1$ su piano orizzontale liscio trainato da $m_2$ appeso a una carrucola | $a = \dfrac{m_2}{m_1 + m_2}\,g \qquad T = \dfrac{m_1 m_2}{m_1 + m_2}\,g$ |
| Due corpi appesi a una carrucola ($m_1 > m_2$) | $a = \dfrac{m_1 - m_2}{m_1 + m_2}\,g \qquad T = \dfrac{2\,m_1 m_2}{m_1 + m_2}\,g$ |
| Bilancia in ascensore con accelerazione $a$ verso l'alto | $N = m\,(g + a)$ |
{{< /formulario >}}
