# Competizione aggiuntiva: Titanic

La competizione [Titanic: Machine Learning from Disaster](https://www.kaggle.com/competitions/titanic) propone di prevedere la sopravvivenza dei passeggeri a partire da informazioni come età, classe e tariffa. È un problema di **classificazione**: il risultato da prevedere, `Survived`, vale 0 o 1.

Questa attività è un approfondimento del corso, non una lezione ufficiale Kaggle. Il codice prepara una prima soluzione e ne misura l’accuratezza su dati di validazione. La valutazione locale non coincide con il punteggio ufficiale, calcolato da Kaggle sulle risposte nascoste del proprio test.

## Preparare i dati

Scarica `train.csv` e `test.csv` dalla [pagina dei dati della competizione](https://www.kaggle.com/competitions/titanic/data), rispettando le condizioni indicate da Kaggle, e inseriscili nella stessa cartella del notebook. Per scaricare i dati o inviare una soluzione può essere necessario accedere a Kaggle e aderire alla competizione. Servono Python, pandas e scikit-learn.

Il file di training contiene la colonna `Survived`; il file di test non la contiene. L'identificativo `PassengerId` serve per il file finale, non è usato come caratteristica del modello.

## Esercizio autonomo

Realizza un modello che preveda la sopravvivenza senza usare il codice dell’esempio seguente. Utilizza i file della competizione e documenta nel notebook ogni passaggio:

1. Esplora i dati: individua la variabile da prevedere, le caratteristiche disponibili e i valori mancanti.
2. Separa i dati con risposte note in un insieme di addestramento e uno di validazione, mantenendo proporzioni simili delle due classi.
3. Prepara le caratteristiche numeriche e categoriche, usando solo l’insieme di addestramento per imparare come trattare i valori mancanti.
4. Costruisci una baseline che preveda sempre la classe più frequente e almeno un modello di classificazione. Confronta la loro accuracy sulla validazione.
5. Esamina alcuni errori, descrivi i limiti del risultato e prova a migliorare il modello senza usare i dati del test ufficiale per prendere decisioni.
6. Riaddestra il modello scelto su tutti i dati con risposte note e genera un CSV con le colonne `PassengerId` e `Survived`, nell’ordine dei passeggeri del test.

Consegna il notebook eseguito, con i risultati e una breve spiegazione delle scelte. Il punteggio sulla validazione è locale; l’eventuale invio a Kaggle è facoltativo.

## Esempio svolto

Il codice seguente è un riferimento da consultare dopo aver provato l’esercizio. Mostra una possibile soluzione, non l’unica.

## Addestrare e valutare

Copia il codice seguente in una cella del notebook ed eseguilo nella cartella dei dati. I valori mancanti vengono completati usando soltanto i dati di addestramento; le categorie vengono trasformate in colonne numeriche dalla pipeline.

```python
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.dummy import DummyClassifier
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

train = pd.read_csv('train.csv')
test = pd.read_csv('test.csv')
features_num = ['Pclass', 'Age', 'SibSp', 'Parch', 'Fare']
features_cat = ['Sex', 'Embarked']
features = features_num + features_cat
X, y = train[features], train['Survived']
X_train, X_valid, y_train, y_valid = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

preprocessing = ColumnTransformer([
    ('numeriche', Pipeline([
        ('mancanti', SimpleImputer(strategy='median')),
        ('scala', StandardScaler()),
    ]), features_num),
    ('categoriche', Pipeline([
        ('mancanti', SimpleImputer(strategy='most_frequent')),
        ('codifica', OneHotEncoder(handle_unknown='ignore')),
    ]), features_cat),
])
model = Pipeline([
    ('preparazione', preprocessing),
    ('classificatore', LogisticRegression(max_iter=1000)),
])
baseline = DummyClassifier(strategy='most_frequent')
baseline.fit(X_train, y_train)
model.fit(X_train, y_train)
print('Accuracy baseline:', accuracy_score(y_valid, baseline.predict(X_valid)))
print('Accuracy modello:', accuracy_score(y_valid, model.predict(X_valid)))
```

L’**accuracy** è la proporzione di previsioni corrette. La baseline prevede sempre la classe più frequente: confrontarla con il modello aiuta a capire se quest’ultimo sta imparando qualcosa di utile. Esamina anche gli errori e confronta eventuali modifiche sullo stesso insieme di validazione.

## Creare il file per Kaggle

Dopo aver scelto il modello, riaddestralo su tutti i dati di training e genera le previsioni sul test ufficiale:

```python
model.fit(X, y)
submission = pd.DataFrame({
    'PassengerId': test['PassengerId'],
    'Survived': model.predict(test[features]),
})
submission.to_csv('titanic_submission.csv', index=False)
print(submission.head())
```

L’invio del CSV nella [pagina della competizione](https://www.kaggle.com/competitions/titanic) è facoltativo. Il punteggio ufficiale viene calcolato da Kaggle; non attribuire al file un punteggio prima dell’invio.
