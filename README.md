# 🛡️ Overbooking Shield

**Strumento di sicurezza difensiva per rilevare sovrapposizioni di prenotazioni tra più canali.**

Overbooking Shield è un'applicazione web progettata per aiutare host e gestori di proprietà a prevenire overbooking analizzando i calendari iCal da diverse piattaforme (Airbnb, Booking.com, siti personali) e identificando conflitti di prenotazione.

## ✨ Caratteristiche

### 🔒 Privacy e Sicurezza
- **100% Privacy**: I dati dei calendari vengono elaborati localmente
- **Nessun tracciamento**: Zero invio di dati a server esterni  
- **GDPR Compliant**: Conforme alle normative sulla privacy
- **Sicurezza SSL**: Gestione sicura delle connessioni HTTPS

### 📅 Gestione Calendari
- **Multi-piattaforma**: Supporto per Airbnb, Booking.com e siti personali
- **Rilevamento automatico**: Identifica automaticamente la piattaforma dal URL
- **Visualizzazione avanzata**: Calendario interattivo con vista mensile, settimanale e agenda
- **Codifica colori**: Eventi distinti per ogni piattaforma

### 🎯 Rilevamento Conflitti
- **Algoritmo avanzato**: Utilizza `date-fns` per il confronto preciso degli intervalli
- **Alerting in tempo reale**: Notifiche immediate sui conflitti rilevati
- **Dettagli completi**: Informazioni dettagliate su ogni sovrapposizione

### 🎨 Interfaccia Utente
- **Design moderno**: Interfaccia pulita con Tailwind CSS
- **Modalità scura/chiara**: Toggle tra temi per comfort visivo
- **Localizzazione italiana**: Interfaccia completamente in italiano
- **Responsive**: Ottimizzata per desktop e mobile
- **Autenticazione**: Sistema demo con credenziali di accesso

## 🚀 Installazione e Configurazione

### Prerequisiti
- **Node.js** (versione 20.x o superiore)
- **npm** (incluso con Node.js)

### Installazione
```bash
# Clona il repository
git clone https://github.com/your-username/overbooking-shield-tool.git
cd overbooking-shield-tool

# Installa le dipendenze
npm install
```

## 🏃‍♂️ Avvio dell'Applicazione

### Opzione 1: Avvio Completo
```bash
# Terminal 1: Avvia il backend
npm run dev:server

# Terminal 2: Avvia il frontend  
npm run dev
```

### Opzione 2: Comandi Separati
```bash
# Backend (porta 5005)
npm run dev:server

# Frontend (porta dinamica, solitamente 5173+)
npm run dev
```

L'applicazione sarà disponibile su `http://localhost:[porta-frontend]`

## 🔐 Accesso Demo

Per accedere all'applicazione utilizza le credenziali demo:
- **Username**: `demo`
- **Password**: `demo123`

## 📖 Come Usare

### 1. Accesso
- Apri l'applicazione nel browser
- Inserisci le credenziali demo
- Clicca su "Accedi al Sistema"

### 2. Configurazione Calendari
- Nella sezione "Collegamenti Calendari"
- Inserisci gli URL dei calendari iCal (.ics) delle tue piattaforme
- Usa "Aggiungi Canale" per più calendari
- Clicca "Controlla Sovrapposizioni"

### 3. Analisi Risultati
- **Riepilogo**: Statistiche generali sui calendari processati
- **Alerting**: Notifiche rosse per conflitti rilevati
- **Calendario visivo**: Vista aggregata di tutti gli eventi
- **Statistiche**: Conteggi eventi per piattaforma

## 🏗️ Architettura

### Frontend (React + TypeScript + Vite)
```
src/
├── App.tsx                    # Componente principale con autenticazione
├── App.jsx                    # Versione legacy semplificata
├── components/
│   ├── CalendarView.tsx       # Visualizzazione calendario avanzata
│   └── CalendarView.jsx       # Versione legacy
├── main.tsx                   # Entry point
└── index.css                  # Stili globali
```

### Backend (Express.js + Node.js)
```
server.js                      # Server API con parsing iCal
```

## 🛠️ Tecnologie Utilizzate

### Frontend
- **React 18**: Framework UI moderno
- **TypeScript**: Tipizzazione statica
- **Vite**: Build tool veloce
- **Tailwind CSS**: Framework CSS utility-first
- **Lucide React**: Libreria icone
- **React Big Calendar**: Componente calendario
- **Axios**: Client HTTP

### Backend  
- **Express.js**: Framework web minimalista
- **Node-iCal**: Parser per file iCal
- **Date-fns**: Libreria per gestione date
- **CORS**: Gestione cross-origin requests

### DevOps
- **ESLint**: Linting per qualità del codice
- **TypeScript**: Controllo tipi statici
- **PostCSS**: Processamento CSS

## 🔧 Scripts Disponibili

```bash
# Sviluppo frontend
npm run dev              # Avvia server sviluppo Vite
npm run build           # Build produzione
npm run preview         # Preview build produzione
npm run lint            # Linting codice

# Sviluppo backend
npm run dev:server      # Avvia server Express
```

## 🎨 Personalizzazione

### Temi e Colori
- **Modalità scura**: Automatica con persistenza localStorage
- **Colori piattaforme**:
  - 🔴 Airbnb: Rosso (#FF5A5F)
  - 🔵 Booking.com: Blu (#003580)
  - 🟢 Siti personali: Verde (#10B981)

### Configurazione Calendario
- **Localizzazione**: Italiana (date, giorni, mesi)
- **Viste**: Mese, Settimana, Giorno, Agenda
- **Icone piattaforme**: A, B, P per identificazione rapida

## 🐛 Risoluzione Problemi

### Backend non si avvia
```bash
# Verifica se porta 5005 è in uso
netstat -ano | findstr :5005

# Termina processo se necessario
taskkill /PID [PID_NUMBER] /F
```

### Errori SSL
Il backend ignora automaticamente gli errori certificati SSL per compatibilità con calendari esterni.

### Calendari non si caricano
- Verifica URL iCal sia accessibile pubblicamente
- Controlla logs console browser per errori CORS
- Assicurati che il server backend sia avviato

## 🤝 Contribuire

1. Fork del progetto
2. Crea feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Apri Pull Request

## 📝 Licenza

Questo progetto è un tool di sicurezza difensiva per uso personale e aziendale.

## 🏠 Made by hosts, for hosts

*Sviluppato da host per host con l'obiettivo di semplificare la gestione delle prenotazioni multi-piattaforma.*

---

**⚠️ Nota di Sicurezza**: Questo è uno strumento di sicurezza difensiva progettato esclusivamente per aiutare nella rilevazione di conflitti di prenotazione. Non utilizzare per scopi malevoli.