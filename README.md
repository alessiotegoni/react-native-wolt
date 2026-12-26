# Wolt Clone

App mobile di food delivery ispirata a Wolt, realizzata per studio con React Native ed Expo. L'obiettivo era esercitarsi su navigazione, animazioni e gestione dello stato riproducendo l'interfaccia di un'app reale. Non è affiliata a Wolt.

> **Stato del progetto:** progetto di studio, non più sviluppato attivamente. Non c'è un backend: ristoranti e menu sono dati di esempio e l'invio dell'ordine è simulato.

## Funzionalità

- **Ristoranti:** elenco con categorie e intestazione che cambia durante lo scroll.
- **Dettaglio ristorante:** menu diviso per sezioni, con schede delle categorie sincronizzate allo scroll, e ricerca tra i piatti.
- **Mappa:** marker dei ristoranti e schede scorrevoli in basso; quando ci si ferma su una scheda, la mappa si centra su quel ristorante.
- **Carrello:** aggiunta dei piatti, rimozione con swipe, quantità e totale, conservati anche dopo la chiusura dell'app.
- **Checkout:** consegna o ritiro, mancia, costi di servizio e consegna, riepilogo del totale.
- **Accesso come ospite:** le schermate private si aprono solo dopo l'ingresso.

## Stack

| Parte | Tecnologia |
| --- | --- |
| Framework | React Native, Expo, Expo Router |
| Linguaggio | TypeScript |
| Stile | NativeWind (Tailwind CSS), StyleSheet |
| Stato | Zustand, salvato con AsyncStorage |
| Dati | TanStack Query (React Query) |
| Animazioni e gesti | Reanimated, Gesture Handler, react-native-screen-transitions |
| Mappe | expo-maps (Google Maps su Android, Apple Maps su iOS), expo-location |

## Scelte tecniche

- **Animazioni legate allo scroll.** Intestazioni, parallasse dell'immagine e schede fisse usano `interpolate` sulla posizione dello scroll. Il codice è commentato passo passo: `components/RestaurantHeader.tsx`, `app/(root)/(private)/(custom)/(restaurant)/[id]/index.tsx`.
- **Accesso ai dati isolato.** Le schermate usano gli hook di `hooks/`, che chiamano i servizi in `api/`. Per collegare un backend vero basterebbe cambiare i servizi.
- **Carrello persistente.** Lo store Zustand ricalcola i totali a ogni modifica e si salva sul dispositivo: `hooks/use-cartstore.ts`.
- **Rotte protette.** `Stack.Protected` di Expo Router separa l'area di accesso da quella privata: `app/(root)/_layout.tsx`.

## Struttura

```
app/          rotte e schermate (Expo Router)
components/   componenti dell'interfaccia
hooks/        query e store Zustand
api/          servizi che oggi restituiscono i dati di esempio
data/         ristoranti, menu, categorie e marker di esempio
constants/    colori e font
utils/        funzioni di supporto
```

## Avvio in locale

Servono Node.js e l'ambiente di sviluppo Android (o Xcode su macOS). Le mappe usano codice nativo, quindi l'app va compilata: Expo Go non basta.

1. Installa le dipendenze:

```bash
npm install
```

2. Per le mappe su Android, in `app.json` sostituisci `YOUR_GOOGLE_MAPS_API_KEY` con una chiave di Google Maps. Non va mai committata.

3. Compila e avvia l'app:

```bash
npm run android
```

## Parti incomplete

- **Accesso:** i pulsanti Apple, Google e Facebook sono solo grafici.
- **Schede Discovery, Stores e Search:** sono segnaposto.
- **Filtri e indirizzi:** le schermate ci sono, ma le scelte non hanno effetto sull'elenco o sull'ordine.
- **Menu:** solo un ristorante di esempio (Pizza Perfetto) ha i piatti.
- **Consegna programmata:** la data si può scegliere, ma non viene salvata nell'ordine. Il selettore è un componente solo per Android.
- **Pagamento:** non è implementato.
