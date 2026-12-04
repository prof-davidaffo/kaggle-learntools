# Storia dell’intelligenza artificiale

> [Autori, fonti e licenze](attribuzioni.html).

![Riassunto della storia dell'apprendimento automatico in uno sketchnote](assets/intro/ml-history.png)
> Sketchnote originale di [Tomomi Imura](https://github.com/girliemac), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), non modificato.


---



La storia dell’intelligenza artificiale attraversa idee e metodi diversi: programmi basati su regole, sistemi capaci di apprendere dagli esempi e reti neurali. Questi filoni si sono sviluppati anche in parallelo, insieme ai progressi della matematica e dell’informatica. L’idea di una «macchina pensante» ha [radici più antiche](https://wikipedia.org/wiki/History_of_artificial_intelligence); qui partiamo dalla nascita dell’IA come campo di ricerca.

---
## 1950: Macchine che pensano

**Alan Turing** è considerato uno dei padri dell’informatica moderna e un pioniere dell’intelligenza artificiale. Nel 1950 pubblicò l’articolo [*Computing Machinery and Intelligence*](https://doi.org/10.1093/mind/LIX.236.433), nel quale affrontò una domanda che avrebbe accompagnato tutta la storia dell’IA: «Le macchine possono pensare?».

Per esplorare il problema propose il **gioco dell’imitazione**, da cui deriva quello che oggi chiamiamo *test di Turing*. Immagina una persona che conversa per iscritto, senza vedere gli interlocutori, con un essere umano e con una macchina. Dopo aver posto delle domande, deve cercare di distinguerli dalle risposte. Se la macchina riesce a rendere difficile la distinzione, il suo comportamento linguistico appare, in quel contesto, simile a quello umano.

Il gioco sposta l’attenzione da una definizione difficile di «pensiero» a un comportamento osservabile. Una conversazione convincente lascia aperte le domande sulla comprensione e sulla coscienza della macchina: sono questioni distinte e discusse. La domanda è ancora attuale quando dialoghiamo con un chatbot: una risposta naturale può essere utile, ma può anche essere sbagliata e va verificata.

Il campo si sviluppò grazie al lavoro di molti ricercatori; qualche anno dopo, il progetto di Dartmouth contribuì a dargli un nome e un programma di ricerca.

---
## 1956: nasce il campo dell’intelligenza artificiale

Nel 1956 un progetto di ricerca estivo a [Dartmouth](https://250.dartmouth.edu/highlights/artificial-intelligence-ai-coined-dartmouth) riunì studiosi interessati a costruire macchine capaci di svolgere compiti associati all’intelligenza. John McCarthy propose il nome **artificial intelligence**: il campo aveva ora un nome e un programma di ricerca condiviso.

---
## 1956–1974: grandi promesse e primi risultati

Nei primi decenni molti ricercatori erano ottimisti: sembrava possibile risolvere rapidamente problemi complessi. Nacquero programmi e robot capaci di lavorare in ambienti limitati.

Un esempio è **ELIZA**, un programma degli anni Sessanta che simulava una conversazione riprendendo e riformulando ciò che l’utente scriveva. Per esempio, a «Sono preoccupato per la scuola» poteva rispondere con una domanda che riprendeva le parole dell’utente. Le sue risposte potevano sembrare comprensive, pur basandosi su schemi e regole che rielaboravano le parole dell’utente.


In quegli stessi anni si studiavano anche sistemi capaci di apprendere dagli esempi. Alla fine degli anni Cinquanta Frank Rosenblatt sviluppò il [perceptron](https://www.si.edu/object/electronic-neural-network-mark-i-perceptron%3Anmah_334414), un primo modello di rete neurale per riconoscere semplici schemi.

## Gli inverni dell’IA e i sistemi esperti

Le aspettative si scontrarono con problemi più difficili del previsto e con risorse di calcolo limitate. L’entusiasmo e parte dei finanziamenti diminuirono: si parla di **inverni dell’IA**.

Negli anni Ottanta si diffusero i **sistemi esperti**, programmi che combinavano una base di regole con un meccanismo capace di applicarle a casi specifici. Per esempio, in un sistema di supporto alla diagnosi, una regola poteva associare una combinazione di sintomi a una possibile ipotesi. Questi sistemi furono utili in ambiti circoscritti, ma raccogliere, mantenere e aggiornare le regole era impegnativo; inoltre, il sistema poteva trovarsi in difficoltà davanti a casi imprevisti. Anche questo approccio incontrò limiti e seguì un’altra fase di rallentamento.

---
## Dagli anni Novanta: imparare dai dati

La ricerca sui metodi capaci di **apprendere dai dati**, avviata nei decenni precedenti, trovò nuove applicazioni. Per esempio, un modello poteva imparare da fotografie etichettate a riconoscere oggetti in nuove immagini.

La maggiore disponibilità di dati digitali e di potenza di calcolo rese praticabili applicazioni sempre più complesse. Il progresso dipese sia dagli algoritmi sia dagli esempi e dalle risorse necessari per addestrarli.

## Anni 2010: il deep learning

Le reti neurali esistevano già da decenni, ma negli anni 2010 reti con più strati, addestrate con grandi quantità di dati e maggiore capacità di calcolo, ottennero risultati notevoli. Nel 2012, per esempio, la rete [AlexNet](https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) segnò un progresso importante nel riconoscimento di immagini nella competizione ImageNet.

Il **deep learning** iniziò così ad avere un ruolo crescente anche nel riconoscimento vocale e nell’elaborazione del linguaggio. La diffusione di questi sistemi rese più rilevanti le domande sulla qualità dei dati, sulla privacy e sulle conseguenze degli errori. È su queste basi che, negli anni successivi, si svilupparono molti strumenti di IA generativa.

## Dal 2022: l’IA generativa incontra il grande pubblico

Il 30 novembre 2022 OpenAI rese disponibile al pubblico un’anteprima di [ChatGPT](https://openai.com/index/chatgpt/), un sistema con cui conversare in linguaggio naturale. La facilità di accesso contribuì a portare l’IA generativa all’attenzione di molte persone. Modelli capaci di generare testi e immagini esistevano già e poggiavano su anni di ricerca.

Un sistema di **IA generativa** produce nuovi contenuti, come testi, immagini, audio o codice. Svolge quindi un compito diverso da un modello che riconosce oggetti nelle fotografie, anche se entrambi possono usare il machine learning.

### Il Transformer e l’attenzione

Un passaggio importante fu il **Transformer**, un’architettura di rete neurale presentata nel [2017](https://arxiv.org/abs/1706.03762), inizialmente applicata alla traduzione automatica. È alla base di molti modelli linguistici moderni. Il suo meccanismo di **attenzione** permette al modello di mettere in relazione diverse parti di una sequenza, anche distanti tra loro.

Consideriamo la frase: «Giulia ha prestato il libro a Marta perché **lei** doveva studiare». Per interpretare «lei» dobbiamo tenere conto delle altre parole; in questo caso la frase può restare ambigua. L’attenzione aiuta il modello a usare il contesto; la risoluzione dell’ambiguità resta comunque un compito difficile.

Il testo viene suddiviso in **token**, che possono essere parole intere o frammenti. Un modello linguistico generativo usa il contesto precedente per stimare il token successivo e ripete il processo per costruire una risposta. Durante l’addestramento ha appreso regolarità da numerosi esempi.

### Risposte convincenti, verifiche necessarie

Un modello può produrre un testo fluido ma sbagliato, inventare una citazione o riprodurre stereotipi. Questi errori sono spesso chiamati **allucinazioni**; il [NIST](https://doi.org/10.6028/NIST.AI.600-1) usa anche il termine *confabulazione*. Anche una risposta dal tono sicuro può contenere errori: fatti e fonti vanno verificati.

---

## Dalla storia alla pratica

Abbiamo incontrato diversi filoni della ricerca sull’IA: programmi basati su regole, modelli che apprendono dai dati, reti neurali e sistemi generativi. Questi approcci continuano a essere studiati e utilizzati anche insieme. Nel corso partiremo dalle basi necessarie per capire come si costruisce e si valuta un modello.

Se Python è nuovo per te, comincia da [Python per il corso](python.html). Poi, in [Introduzione al Machine Learning](corsi/machine_learning/tut1.html), useremo dati su immobili per costruire modelli, formulare previsioni e misurarne gli errori. In seguito, [Introduzione al Deep Learning](corsi/deep_learning_intro/tut1.html) presenterà i neuroni artificiali, le reti e il loro addestramento: le basi per comprendere anche architetture più complesse come il Transformer.

---
