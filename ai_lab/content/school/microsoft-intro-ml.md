# Introduzione all’intelligenza artificiale

> [Autori, fonti e licenze](attribuzioni.html).

## Quando diciamo «intelligenza artificiale»

Oggi, sentendo parlare di intelligenza artificiale, è facile pensare subito a un chatbot che risponde alle domande o a un programma che crea immagini. Questi strumenti fanno parte dell’**IA generativa**: ricevono una richiesta e producono un contenuto, come un testo, un’immagine, un brano audio o del codice.

L’intelligenza artificiale ha però una storia più lunga e comprende molti altri sistemi. Pensiamo ai nemici di un vecchio videogioco: una guardia può pattugliare un corridoio, inseguire il giocatore quando lo vede e tornare al suo posto dopo averlo perso di vista. Il suo comportamento può essere costruito con semplici regole scelte dal programmatore. In un videogioco, anche un sistema di questo tipo viene comunemente chiamato **IA**, perché controlla le azioni di un personaggio in risposta a ciò che accade nel gioco.

Anche gli elettrodomestici offrono esempi interessanti. Una lavatrice può usare sensori per rilevare il carico e regolare la quantità d’acqua o la durata del lavaggio; alcuni modelli usano tecniche di IA per adattare il programma. In generale, sensori e regolazioni automatiche fanno parte dell’**automazione**: per capire se una funzione usa tecniche di IA occorre vedere come è realizzata. Questo esempio ci aiuta a distinguere il comportamento che osserviamo dalla tecnologia che lo rende possibile.

Questi casi mostrano quanto possano essere diversi i compiti affidati a un programma: guidare un personaggio, regolare un ciclo di lavaggio o generare un testo. Per capirli è utile chiedersi quali informazioni riceve il sistema, come le usa e quale risultato produce.

## Che cos’è l’intelligenza artificiale?

L’**intelligenza artificiale** (IA) è un campo dell’informatica che studia e costruisce sistemi capaci di svolgere compiti associati all’intelligenza, come riconoscere immagini, elaborare il linguaggio, pianificare azioni o risolvere problemi. L’espressione raccoglie sia i metodi studiati dai ricercatori sia i sistemi costruiti per svolgere questi compiti.

Un programma può riconoscere oggetti nelle fotografie, un altro suggerire un percorso e un altro ancora conversare. Ognuno viene progettato per compiti specifici e ha capacità e limiti legati al modo in cui è costruito. La parola «intelligenza» invita quindi a osservare che cosa il sistema sa fare e in quali condizioni lo fa.

## Come si costruisce un sistema di IA?

Un primo modo consiste nel descrivere il problema attraverso **regole scritte dalle persone**. La guardia del videogioco, per esempio, può seguire una regola come «se il giocatore entra nel campo visivo, inseguilo». Il programmatore stabilisce le condizioni e le azioni corrispondenti; il gioco applica le regole durante la partita.

Per altri compiti le regole diventano difficili da elencare. Consideriamo il riconoscimento di fotografie di gatti: gli animali possono avere colori diversi, apparire da angolazioni insolite o occupare solo una parte dell’immagine. Descrivere in anticipo tutte queste possibilità richiede molto lavoro. Possiamo allora usare esempi di immagini per costruire un modello capace di riconoscere caratteristiche utili al compito. È l’idea alla base di molti metodi di **machine learning**.

Regole e apprendimento dai dati sono due approcci che possono anche essere combinati in uno stesso sistema. La scelta dipende dal problema, dalle conoscenze disponibili e dagli esempi che possiamo raccogliere.

## Che cos’è il machine learning?

Il **machine learning** (ML), o apprendimento automatico, comprende metodi che costruiscono modelli a partire dai dati. Un **algoritmo di apprendimento** analizza gli esempi disponibili e produce un **modello**; il modello usa ciò che ha appreso per formulare previsioni su nuovi casi. La fase in cui il modello viene costruito a partire dagli esempi si chiama **addestramento**.

Supponiamo di voler stimare il prezzo di una casa. Raccogliamo informazioni su immobili già venduti: per ciascuno conosciamo, per esempio, la superficie, il numero di stanze e il prezzo. L’algoritmo usa questi dati per costruire un modello che cerca relazioni tra le caratteristiche delle case e il loro prezzo. Possiamo poi fornire al modello le caratteristiche di un’altra casa e ottenere una stima.

Il machine learning viene usato anche per compiti diversi. Un servizio musicale può proporre brani a partire dagli ascolti precedenti; un programma può imparare da fotografie etichettate a distinguere cani e gatti; un filtro di posta può usare messaggi già classificati per riconoscere lo spam. In ogni esempio cambiano i dati, il risultato richiesto e il modo in cui valutiamo la risposta.

Una stima o una classificazione può essere sbagliata. Per capire quanto funziona un modello lo mettiamo alla prova su **dati separati da quelli di addestramento**. Nel caso delle case confrontiamo i prezzi previsti con quelli reali: così possiamo misurare gli errori e capire quanto sono accurate le stime su immobili nuovi. Nel corso proveremo anche a ridurre questi errori.

## Che cos’è il deep learning?

Il **deep learning** è una famiglia di metodi di machine learning basati su **reti neurali** con più strati. Una rete riceve dati in ingresso e li elabora attraverso una sequenza di operazioni; durante l’addestramento i suoi parametri vengono modificati in modo da migliorare il risultato sul compito assegnato.

Questi metodi sono usati, per esempio, in molti sistemi che elaborano immagini, audio e linguaggio. Una rete può contribuire a riconoscere parole in una registrazione oppure individuare oggetti in una fotografia. Nel corso di deep learning incontreremo i neuroni artificiali, gli strati di una rete e il modo in cui vengono addestrati.

## Che cos’è l’IA generativa?

L’**IA generativa** comprende sistemi capaci di produrre nuovi contenuti, come testi, immagini, audio o codice. A partire da una richiesta, un modello può per esempio scrivere una bozza, creare un’immagine o proporre una porzione di programma. Molti di questi sistemi usano reti neurali profonde, addestrate su grandi raccolte di dati.

L’espressione *IA generativa* descrive il tipo di compito svolto; *deep learning* indica invece una famiglia di metodi. Un sistema che genera un’immagine e uno che riconosce oggetti nelle fotografie possono quindi usare entrambi il deep learning, pur producendo risultati diversi.

Una risposta scorrevole o un’immagine convincente possono contenere errori. Un assistente può, per esempio, inventare una fonte oppure presentare come certo un fatto inesatto. Per usare i risultati serve attenzione al contesto e, quando contano precisione e affidabilità, una verifica delle informazioni e delle fonti.

## Come si collegano questi termini?

L’**intelligenza artificiale** è il campo più ampio. Il **machine learning** comprende metodi dell’IA che costruiscono modelli a partire dai dati; il **deep learning** comprende metodi di machine learning basati su reti neurali con più strati. L’**IA generativa** riguarda invece la produzione di contenuti e include molti sistemi costruiti con il deep learning.

La **data science** si occupa più in generale di ricavare informazioni dai dati. Comprende attività come raccoglierli, esplorarli e interpretarli, e può usare anche metodi di machine learning. Un’analisi dei dati può, per esempio, descrivere come sono distribuiti i prezzi delle case; un modello può usare quei dati anche per stimare il prezzo di un nuovo immobile.

![Relazioni tra intelligenza artificiale, machine learning, deep learning e data science](assets/intro/ai-ml-ds.png)

> Infografica di [Jen Looper](https://twitter.com/jenlooper), ispirata da [questa grafica](https://softwareengineering.stackexchange.com/questions/366996/distinction-between-ai-ml-neural-networks-deep-learning-and-data-mining).

## La qualità dei dati conta

Un modello impara dagli esempi che riceve. Dati incompleti, errati o poco rappresentativi possono produrre previsioni inaffidabili, anche quando l’algoritmo è avanzato. Per esempio, se gli immobili provengono solo da una grande città, il modello potrebbe stimare male i prezzi in un piccolo paese. Per questo raccogliere, esplorare e verificare i dati è parte del lavoro: occorre considerare anche quanto assomigliano ai casi su cui useremo il modello.

## Il percorso che seguiremo

Nella prossima lezione ripercorreremo alcune tappe della storia dell’IA, dai primi programmi ai sistemi generativi. Poi passeremo alla pratica: esploreremo i dati sugli immobili, sceglieremo le caratteristiche da usare e costruiremo un modello per stimare i prezzi. Confronteremo le sue previsioni con prezzi reali e proveremo a ridurre gli errori.

Infine studieremo le basi del deep learning e costruiremo reti neurali. Lungo il percorso ritroveremo le idee introdotte qui e vedremo più da vicino come dati, algoritmi e modelli contribuiscono ai risultati di un sistema.
