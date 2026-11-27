+++
title = "Principi della dinamica"
disciplina = 'fisica'
anno = 4
classi = [4]
weight = 20
ripasso = ['/vademecum/fisica/forze-equilibrio', '/vademecum/fisica/vettori', '/vademecum/fisica/cinematica', '/vademecum/fisica/moto-piano', '/pages/pyphysics/equilibrium/intro_forces', '/pages/pyphysics/equilibrium/eq_piano_inclinato']
+++

1. Cosa afferma il primo principio della dinamica? Cos'è un sistema di riferimento inerziale?
    > Se la forza risultante su un corpo è nulla, il corpo resta fermo o continua a muoversi di moto rettilineo uniforme. Un sistema di riferimento inerziale è un sistema in cui vale il primo principio (fermo o in moto rettilineo uniforme rispetto alle stelle fisse; con buona approssimazione la Terra).
    * Perché il primo principio si chiama anche principio d'inerzia?
        > Perché descrive l'inerzia, cioè la tendenza dei corpi a mantenere il proprio stato di quiete o di moto rettilineo uniforme: per cambiare la velocità serve una forza.
    * Un corpo che si muove di moto rettilineo uniforme è soggetto a forze?
        > Può esserlo, ma la loro risultante è nulla: le forze si bilanciano (ad esempio la spinta del motore e l'attrito di un'auto a velocità costante). Non serve una forza per mantenere il moto.
1. Cosa afferma il secondo principio? Come si definisce la massa inerziale?
    > La forza risultante su un corpo è uguale al prodotto della massa per l'accelerazione: $\vec F_{\text{tot}} = m\,\vec a$, e accelerazione e forza hanno stessa direzione e verso. La massa inerziale è il rapporto $m = \dfrac{F}{a}$: misura quanto il corpo si oppone alle variazioni di velocità.
    * Qual è l'unità di misura della forza nel SI? Come si esprime in unità fondamentali?
        > È il newton: $1\ \text{N} = 1\ \text{kg} \cdot \text{m/s}^2$, la forza che imprime a una massa di 1 kg un'accelerazione di $1\ \text{m/s}^2$.
    * Perché nel secondo principio compare la forza risultante e non una singola forza?
        > Perché l'accelerazione dipende dall'effetto complessivo di tutte le forze agenti sul corpo: le forze si sommano come vettori e conta solo la loro somma.
1. Che differenza c'è tra massa e peso? Come cambia il peso di un corpo sulla Luna?
    > La massa (in kg) è una proprietà del corpo e non cambia; il peso è la forza con cui il corpo è attratto da un pianeta, $P = m\,g$, in newton. Sulla Luna $g_L = 1{,}62\ \text{m/s}^2$, quindi il peso è circa un sesto di quello sulla Terra, mentre la massa resta uguale.
1. Cosa afferma il terzo principio? Perché azione e reazione non si annullano?
    > Se un corpo A esercita una forza su un corpo B, B esercita su A una forza uguale in modulo e direzione e opposta in verso: $\vec F_{A \to B} = -\vec F_{B \to A}$. Non si annullano perché agiscono su corpi diversi.
1. Che differenza c'è tra statica e dinamica? In quale caso particolare il secondo principio si riduce alla condizione di equilibrio?
    > La statica studia i corpi in equilibrio, la dinamica il legame tra forze e moto. Se $\vec a = \vec 0$ (corpo fermo o in moto rettilineo uniforme) il secondo principio diventa $\vec F_{\text{tot}} = \vec 0$, la condizione di equilibrio.
1. Come si imposta un problema di dinamica?
    > Si disegna il diagramma di corpo libero, si sceglie un sistema di assi, si scompongono le forze e si scrive il secondo principio lungo ciascun asse; poi si risolve il sistema di equazioni per trovare le incognite.
    * Come si disegna il diagramma di corpo libero?
        > Si isola il corpo e si disegnano tutte le forze che agiscono su di esso (peso, reazione normale, attrito, tensioni, ...), ciascuna con la sua direzione e verso, senza le forze che il corpo esercita sugli altri.
    * Come si sceglie il sistema di assi più comodo?
        > Conviene orientare un asse nella direzione dell'accelerazione (ad esempio parallelo al piano inclinato): così l'accelerazione ha una sola componente e il maggior numero di forze cade lungo gli assi.
    * Come si scrive il secondo principio lungo gli assi?
        > Si sommano con il loro segno le componenti delle forze su ciascun asse: $F_{\text{tot},x} = m\,a_x$ e $F_{\text{tot},y} = m\,a_y$.
1. Perché tutti i corpi, trascurando l'attrito dell'aria, cadono con la stessa accelerazione?
    > Perché il peso è proporzionale alla massa: $a = \dfrac{P}{m} = \dfrac{m\,g}{m} = g$. Un corpo più pesante subisce una forza maggiore ma ha anche più inerzia, e la massa si semplifica.
1. Come si muove un corpo su un piano inclinato, con e senza attrito?
    > Senza attrito scende con accelerazione costante $a = g\sin\alpha$ (MRUA). Con attrito l'accelerazione è minore, $a = g(\sin\alpha - \mu_d\cos\alpha)$; se l'attrito statico è sufficiente il corpo resta fermo.
    * Come si calcola l'accelerazione lungo il piano?
        > Si scompone il peso: la componente parallela $m\,g\sin\alpha$ fa scendere il corpo, la perpendicolare $m\,g\cos\alpha$ è bilanciata da $N$. Lungo il piano $m\,a = m\,g\sin\alpha - \mu_d\,m\,g\cos\alpha$.
    * Che differenza c'è tra attrito statico e attrito dinamico?
        > L'attrito statico agisce quando il corpo è fermo e si adatta alla forza applicata fino a un massimo $\mu_s\,F_\perp$; quello dinamico agisce quando il corpo scivola e vale $F_d = \mu_d\,F_\perp$, di solito con $\mu_d < \mu_s$.
1. Come si studia il moto di due corpi collegati da una fune (ad esempio con una carrucola)?
    > Si disegna il diagramma di corpo libero di ciascun corpo, includendo la tensione $T$ della fune, e si scrive il secondo principio per ciascuno; si risolve il sistema nelle incognite $a$ e $T$ (fune ideale: inestensibile e di massa trascurabile).
    * Perché i due corpi hanno la stessa accelerazione in modulo?
        > Perché la fune è inestensibile: di quanto si sposta un corpo si sposta anche l'altro, quindi hanno la stessa velocità e la stessa accelerazione in modulo.
1. Qual è la forza centripeta nel moto circolare uniforme? Da cosa può essere fornita?
    > È la forza risultante, diretta verso il centro, necessaria per mantenere un corpo su una traiettoria circolare: $F_c = m\,\dfrac{v^2}{r} = m\,\omega^2 r$. Non è una forza nuova: può essere fornita da una tensione, dall'attrito, dalla gravità, da una reazione vincolare.
    * Chi fornisce la forza centripeta a un'auto in curva? E alla Luna che orbita intorno alla Terra?
        > All'auto la fornisce l'attrito statico tra pneumatici e asfalto; alla Luna la fornisce la forza di gravità con cui la Terra la attrae.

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

{{< /formulario >}}
