# Competizione aggiuntiva: House Prices

La competizione [House Prices: Advanced Regression Techniques](https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques) chiede di prevedere il prezzo di vendita delle case di Ames, Iowa. È un problema di **regressione**, perché il valore da prevedere, `SalePrice`, è numerico.

Il problema richiama l’esercizio 7, ma la competizione ha una propria pagina e un proprio criterio di valutazione. Questa attività è un approfondimento del corso, non una lezione ufficiale Kaggle.

## Preparare i dati

Scarica i file `train.csv` e `test.csv` dalla [pagina dei dati della competizione](https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques/data), rispettando le condizioni indicate da Kaggle, e mettili nella stessa cartella del notebook. Per scaricarli o inviare una soluzione può essere necessario accedere a Kaggle e aderire alla competizione. Servono Python, pandas, NumPy e scikit-learn.

I dati di training contengono `SalePrice`; quelli di test non contengono i prezzi. Per evitare di confondere dataset con nomi uguali, usa una cartella dedicata a questa competizione.

## Esercizio autonomo

Realizza un modello che stimi i prezzi senza usare il codice dell’esempio seguente. Utilizza i file della competizione e documenta nel notebook ogni passaggio:

1. Esplora i dati: individua `SalePrice`, le caratteristiche disponibili e i valori mancanti. Non usare `Id` come caratteristica predittiva.
2. Separa i dati con prezzi noti in un insieme di addestramento e uno di validazione.
3. Scegli alcune caratteristiche e prepara i dati, imparando eventuali trasformazioni e sostituzioni dei valori mancanti solo sull’insieme di addestramento.
4. Confronta una baseline che preveda sempre la mediana dei prezzi con almeno un modello di regressione. Misura entrambi sulla validazione usando la radice dell’errore quadratico medio dei logaritmi dei prezzi; le previsioni devono essere positive per calcolare il logaritmo.
5. Esamina alcuni errori e prova a migliorare il modello, spiegando le scelte e i limiti della valutazione.
6. Riaddestra il modello scelto su tutti i dati con prezzi noti e genera un CSV con le colonne `Id` e `SalePrice`, nell’ordine delle case del test ufficiale.

Consegna il notebook eseguito, con i risultati e una breve spiegazione delle scelte. Il punteggio sulla validazione è locale; l’eventuale invio a Kaggle è facoltativo.

## Esempio svolto

Il codice seguente è un riferimento da consultare dopo aver provato l’esercizio. Mostra una possibile soluzione, non l’unica.

## Addestrare e valutare

Questo primo modello usa sette caratteristiche numeriche. La pipeline riempie i valori mancanti con la mediana appresa solo sul training e addestra una random forest. La valutazione usa la **radice dell’errore quadratico medio sui logaritmi dei prezzi**: penalizza gli errori relativi e usa la stessa metrica della competizione.

```python
import numpy as np
import pandas as pd
from sklearn.dummy import DummyRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.impute import SimpleImputer
from sklearn.metrics import mean_squared_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline

train = pd.read_csv('train.csv')
test = pd.read_csv('test.csv')
features = ['LotArea', 'YearBuilt', '1stFlrSF', '2ndFlrSF',
            'FullBath', 'BedroomAbvGr', 'TotRmsAbvGrd']
X, y = train[features], train['SalePrice']
X_train, X_valid, y_train, y_valid = train_test_split(
    X, y, test_size=0.2, random_state=42
)
model = Pipeline([
    ('mancanti', SimpleImputer(strategy='median')),
    ('modello', RandomForestRegressor(n_estimators=200, random_state=42, n_jobs=-1)),
])
baseline = DummyRegressor(strategy='median')
baseline.fit(X_train, y_train)
model.fit(X_train, y_train)

def errore_log(prezzi, previsioni):
    return np.sqrt(mean_squared_error(np.log(prezzi), np.log(previsioni)))

print('Errore baseline:', errore_log(y_valid, baseline.predict(X_valid)))
print('Errore modello:', errore_log(y_valid, model.predict(X_valid)))
```

Un errore più basso è migliore. Il valore locale dipende dalla suddivisione scelta: non è il punteggio ufficiale della competizione. Puoi confrontare caratteristiche e modelli usando la stessa validazione, tenendo conto che scegliere ripetutamente sulla stessa suddivisione può rendere ottimistica la stima.

## Creare il file per Kaggle

Una volta scelto il modello, riaddestralo su tutti i dati di training e produci il CSV con gli identificativi originali:

```python
model.fit(X, y)
submission = pd.DataFrame({
    'Id': test['Id'],
    'SalePrice': model.predict(test[features]),
})
submission.to_csv('house_prices_submission.csv', index=False)
print(submission.head())
```

L’invio alla [pagina della competizione](https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques) è facoltativo. Il punteggio ufficiale è calcolato da Kaggle sui prezzi nascosti del test.
