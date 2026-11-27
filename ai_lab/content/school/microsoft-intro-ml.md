# Microsoft: introduzione al machine learning

> **Fonte:** lezione Microsoft adattata per questo percorso. [Attribuzioni e licenze](attribuzioni.html).


## Come riconoscere lo spam?

Ogni giorno un filtro deve decidere se un messaggio è spam. Potremmo scrivere regole a mano, ma i messaggi cambiano e una singola parola non basta sempre a riconoscerli.

Con il **machine learning** possiamo fornire al sistema esempi di messaggi già classificati. Un algoritmo costruisce un modello che cerca regolarità negli esempi e le usa per classificare nuovi messaggi. Il modello può sbagliare: per capire quanto funziona, dobbiamo provarlo anche su dati che non ha usato per imparare.


## Che cos’è il machine learning?

Il **machine learning** (ML), o apprendimento automatico, comprende metodi che costruiscono modelli a partire dai dati. Un **algoritmo di apprendimento** analizza gli esempi disponibili e produce un modello; il modello usa ciò che ha appreso per formulare previsioni su nuovi casi.

Nel filtro antispam gli esempi sono messaggi già etichettati. Nel caso delle case possono essere immobili di cui conosciamo superficie, numero di stanze e prezzo. Il modello cerca relazioni tra queste informazioni e impara a stimare il prezzo di una casa non ancora vista. La stima non è una certezza: è una previsione da confrontare con la realtà.

---
## IA, ML e deep learning

L’**intelligenza artificiale** (IA) è il campo più ampio: comprende diversi modi di costruire sistemi capaci di svolgere compiti associati all’intelligenza, anche usando regole scritte dalle persone. Il **machine learning** è una famiglia di metodi dell’IA in cui i modelli vengono costruiti a partire dai dati.

Il **deep learning** è a sua volta una famiglia di metodi di machine learning basati su reti neurali con più strati. È usato, per esempio, in molti sistemi che elaborano immagini, audio e linguaggio. La *data science* si occupa più in generale di ricavare informazioni dai dati e può usare anche metodi di machine learning.

![AI, ML, deep learning, data science](assets/intro/ai-ml-ds.png)

> Un diagramma che mostra le relazioni tra AI, ML, deep learning e data science. Infografica di [Jen Looper](https://twitter.com/jenlooper) ispirata da [questa grafica](https://softwareengineering.stackexchange.com/questions/366996/distinction-between-ai-ml-neural-networks-deep-learning-and-data-mining)

---
## Perché studiare il machine learning?

Il machine learning aiuta a trovare regolarità nei dati e a formulare previsioni o decisioni. Può essere utile quando descrivere a mano tutte le regole è difficile: per esempio, per filtrare messaggi, stimare il prezzo di una casa o riconoscere immagini.

Nel corso lavoreremo con dati su immobili. Prima esploreremo le informazioni disponibili, poi sceglieremo le caratteristiche da usare e costruiremo un modello per stimare i prezzi. Infine confronteremo le sue previsioni con prezzi reali e proveremo a ridurre gli errori.

Per valutare il modello useremo **dati separati da quelli di addestramento**. Un risultato buono sugli esempi già visti non basta: ciò che ci interessa è capire se il modello funziona anche su case nuove.

## La qualità dei dati conta

Un modello impara dagli esempi che riceve. Dati incompleti, errati o poco rappresentativi possono produrre previsioni inaffidabili, anche quando l’algoritmo è avanzato. Per esempio, se gli immobili provengono solo da una grande città, il modello potrebbe stimare male i prezzi in un piccolo paese. Per questo raccogliere, esplorare e verificare i dati è parte del lavoro: occorre considerare anche quanto assomigliano ai casi su cui useremo il modello.
