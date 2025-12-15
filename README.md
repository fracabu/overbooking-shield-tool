# Overbooking Shield

**Defensive security tool for detecting booking overlaps across multiple channels**

[English](#english) | [Italiano](#italiano)

---

## English

### Overview

Overbooking Shield is a web application designed to help hosts and property managers prevent overbooking by analyzing iCal calendars from various platforms (Airbnb, Booking.com, personal websites) and identifying booking conflicts in real-time.

### Key Features

- **100% Privacy** - Calendar data processed locally, zero data sent to external servers
- **Multi-Platform Support** - Airbnb, Booking.com, and personal website calendars
- **Auto-Detection** - Automatically identifies platform from URL
- **Advanced Calendar View** - Interactive calendar with month, week, and agenda views
- **Real-Time Alerting** - Immediate notifications on detected conflicts
- **Dark/Light Mode** - Theme toggle with localStorage persistence
- **Italian Localization** - Full Italian interface support

### Tech Stack

**Frontend:**
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Big Calendar
- Lucide React icons
- Axios

**Backend:**
- Express.js + Node.js
- Node-iCal parser
- Date-fns
- CORS

### Quick Start

```bash
# Clone repository
git clone https://github.com/fracabu/overbooking-shield-tool.git
cd overbooking-shield-tool

# Install dependencies
npm install

# Terminal 1: Start backend (port 5005)
npm run dev:server

# Terminal 2: Start frontend
npm run dev
```

### Demo Access

- **Username**: `demo`
- **Password**: `demo123`

### How to Use

1. **Login** - Access with demo credentials
2. **Add Calendars** - Enter iCal URLs from your booking platforms
3. **Check Overlaps** - Click "Controlla Sovrapposizioni"
4. **Review Results** - View conflict alerts and calendar visualization

### Platform Colors

| Platform | Color |
|----------|-------|
| Airbnb | Red (#FF5A5F) |
| Booking.com | Blue (#003580) |
| Personal Sites | Green (#10B981) |

### Project Structure

```
overbooking-shield-tool/
├── src/
│   ├── App.tsx
│   ├── components/
│   │   └── CalendarView.tsx
│   ├── main.tsx
│   └── index.css
└── server.js
```

### Commands

```bash
npm run dev         # Start frontend dev server
npm run dev:server  # Start backend server
npm run build       # Production build
npm run lint        # Code linting
```

### License

MIT License - Defensive security tool for personal and business use.

---

## Italiano

### Panoramica

Overbooking Shield e un'applicazione web progettata per aiutare host e gestori di proprieta a prevenire overbooking analizzando i calendari iCal da diverse piattaforme (Airbnb, Booking.com, siti personali) e identificando conflitti di prenotazione in tempo reale.

### Funzionalita Principali

- **100% Privacy** - Dati calendario elaborati localmente, zero invio a server esterni
- **Supporto Multi-Piattaforma** - Calendari Airbnb, Booking.com e siti personali
- **Auto-Rilevamento** - Identifica automaticamente la piattaforma dall'URL
- **Vista Calendario Avanzata** - Calendario interattivo con viste mese, settimana e agenda
- **Alerting Real-Time** - Notifiche immediate sui conflitti rilevati
- **Modalita Scura/Chiara** - Toggle tema con persistenza localStorage
- **Localizzazione Italiana** - Interfaccia completamente in italiano

### Stack Tecnologico

**Frontend:**
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Big Calendar
- Lucide React icons
- Axios

**Backend:**
- Express.js + Node.js
- Parser Node-iCal
- Date-fns
- CORS

### Avvio Rapido

```bash
# Clona repository
git clone https://github.com/fracabu/overbooking-shield-tool.git
cd overbooking-shield-tool

# Installa dipendenze
npm install

# Terminale 1: Avvia backend (porta 5005)
npm run dev:server

# Terminale 2: Avvia frontend
npm run dev
```

### Accesso Demo

- **Username**: `demo`
- **Password**: `demo123`

### Come Usare

1. **Login** - Accedi con credenziali demo
2. **Aggiungi Calendari** - Inserisci URL iCal dalle tue piattaforme di prenotazione
3. **Controlla Sovrapposizioni** - Clicca "Controlla Sovrapposizioni"
4. **Analizza Risultati** - Visualizza alert conflitti e calendario

### Colori Piattaforme

| Piattaforma | Colore |
|-------------|--------|
| Airbnb | Rosso (#FF5A5F) |
| Booking.com | Blu (#003580) |
| Siti Personali | Verde (#10B981) |

### Struttura Progetto

```
overbooking-shield-tool/
├── src/
│   ├── App.tsx
│   ├── components/
│   │   └── CalendarView.tsx
│   ├── main.tsx
│   └── index.css
└── server.js
```

### Comandi

```bash
npm run dev         # Avvia server dev frontend
npm run dev:server  # Avvia server backend
npm run build       # Build produzione
npm run lint        # Linting codice
```

### Licenza

MIT License - Strumento di sicurezza difensiva per uso personale e aziendale.
