import express from 'express';
import cors from 'cors';
import axios from 'axios';
import https from 'https';
import ical from 'node-ical';
import { areIntervalsOverlapping, parseISO, isValid } from 'date-fns';

// Create an HTTPS agent that ignores SSL certificate errors
const httpsAgent = new https.Agent({
  rejectUnauthorized: false
});

const app = express();
const PORT = 5005;

// Middleware
app.use(cors());
app.use(express.json());

// Route di base
app.get('/', (req, res) => {
  res.json({ 
    message: 'Overbooking Shield API Server', 
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      checkCalendars: 'POST /api/check-calendars'
    }
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Overbooking Shield API'
  });
});

// Funzione per convertire eventi ical in formato standardizzato
function parseIcalEvents(icalData, sourceUrl) {
  const events = [];
  
  console.log(`\n--- PARSING CALENDAR: ${sourceUrl} ---`);
  console.log(`Oggetti trovati nel calendario:`, Object.keys(icalData).length);
  
  for (const key in icalData) {
    const event = icalData[key];
    
    console.log(`\nProcessing key: ${key}`);
    console.log(`Event type: ${event.type}`);
    
    if (event.type === 'VEVENT') {
      console.log('Found VEVENT:');
      console.log('  - Summary:', event.summary);
      console.log('  - Start:', event.start);
      console.log('  - End:', event.end);
      console.log('  - Description:', event.description?.substring(0, 100));
      
      if (event.start && event.end) {
        // Gestisce sia Date objects che stringhe ISO
        let startDate, endDate;
        
        if (event.start instanceof Date) {
          startDate = event.start;
        } else if (typeof event.start === 'string') {
          startDate = parseISO(event.start);
        } else {
          console.log('  - SKIP: Cannot parse start date');
          continue; // Skip se non riusciamo a parsare la data
        }
        
        if (event.end instanceof Date) {
          endDate = event.end;
        } else if (typeof event.end === 'string') {
          endDate = parseISO(event.end);
        } else {
          console.log('  - SKIP: Cannot parse end date');
          continue;
        }
        
        // Verifica che le date siano valide
        if (!isValid(startDate) || !isValid(endDate)) {
          console.log('  - SKIP: Invalid dates');
          continue;
        }
        
        console.log('  - ADDED: Event successfully parsed');
        console.log('    Start Date:', startDate.toISOString());
        console.log('    End Date:', endDate.toISOString());
        
        // Migliora il titolo basato sulla piattaforma e il contenuto
        let improvedTitle = event.summary || 'Prenotazione';
        let platform = 'Unknown';
        
        // Determina la piattaforma dal source URL
        if (sourceUrl.includes('booking.com')) {
          platform = 'Booking.com';
          // Se è un evento CLOSED di Booking, migliora il titolo
          if (improvedTitle.includes('CLOSED') || improvedTitle.includes('Not available')) {
            improvedTitle = 'Prenotazione Booking.com';
          }
        } else if (sourceUrl.includes('airbnb')) {
          platform = 'Airbnb';
          // Se è un evento generico di Airbnb, migliora il titolo
          if (improvedTitle === 'Busy' || improvedTitle === 'Not available' || improvedTitle.includes('CLOSED')) {
            improvedTitle = 'Prenotazione Airbnb';
          }
        }
        
        events.push({
          id: key,
          title: improvedTitle,
          start: startDate,
          end: endDate,
          source: sourceUrl,
          platform: platform,
          description: event.description || '',
          location: event.location || ''
        });
        
        console.log('    Improved Title:', improvedTitle);
        console.log('    Platform:', platform);
      } else {
        console.log('  - SKIP: Missing start or end date');
      }
    }
  }
  
  return events;
}

// Funzione per rilevare sovrapposizioni
function detectOverlappings(events) {
  const alerts = [];
  
  // Ordina eventi per data di inizio
  const sortedEvents = [...events].sort((a, b) => a.start - b.start);
  
  for (let i = 0; i < sortedEvents.length; i++) {
    for (let j = i + 1; j < sortedEvents.length; j++) {
      const eventA = sortedEvents[i];
      const eventB = sortedEvents[j];
      
      // Se l'evento B inizia dopo la fine dell'evento A, non ci sono più sovrapposizioni possibili
      if (eventB.start >= eventA.end) {
        break;
      }
      
      // Verifica sovrapposizione usando date-fns
      const overlap = areIntervalsOverlapping(
        { start: eventA.start, end: eventA.end },
        { start: eventB.start, end: eventB.end }
      );
      
      if (overlap) {
        alerts.push({
          id: `overlap-${eventA.id}-${eventB.id}`,
          eventA: {
            title: eventA.title,
            start: eventA.start,
            end: eventA.end,
            source: eventA.source
          },
          eventB: {
            title: eventB.title,
            start: eventB.start,
            end: eventB.end,
            source: eventB.source
          },
          message: `Conflitto tra "${eventA.title}" e "${eventB.title}"`
        });
      }
    }
  }
  
  return alerts;
}

// Endpoint principale
app.post('/api/check-calendars', async (req, res) => {
  try {
    const { calendarUrls } = req.body;
    
    if (!calendarUrls || !Array.isArray(calendarUrls)) {
      return res.status(400).json({ 
        error: 'calendarUrls deve essere un array di URL' 
      });
    }
    
    const allEvents = [];
    const errors = [];
    
    // Processa ogni calendario
    for (const url of calendarUrls) {
      if (!url || url.trim() === '') continue;
      
      try {
        console.log(`Scaricando calendario da: ${url}`);
        
        const response = await axios.get(url, {
          timeout: 15000,
          httpsAgent: httpsAgent, // Use the custom HTTPS agent
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            'Accept': 'text/calendar, application/calendar, text/plain, */*',
            'Accept-Language': 'it-IT,it;q=0.9,en;q=0.8',
            'Cache-Control': 'no-cache'
          }
        });
        
        console.log(`Dati grezzi ricevuti (primi 500 char):`);
        console.log(response.data.substring(0, 500));
        
        const icalData = ical.parseICS(response.data);
        const events = parseIcalEvents(icalData, url);
        
        allEvents.push(...events);
        console.log(`Trovati ${events.length} eventi in ${url}`);
        console.log(`--- FINE PARSING CALENDAR ---\n`);
        
      } catch (error) {
        console.error(`Errore nel processare ${url}:`, error.message);
        errors.push({
          url,
          error: error.message
        });
      }
    }
    
    // Rileva sovrapposizioni
    const overbookingAlerts = detectOverlappings(allEvents);
    
    console.log(`Totale eventi: ${allEvents.length}`);
    console.log(`Sovrapposizioni rilevate: ${overbookingAlerts.length}`);
    
    res.json({
      success: true,
      allEvents,
      overbookingAlerts,
      errors,
      summary: {
        totalEvents: allEvents.length,
        totalConflicts: overbookingAlerts.length,
        calendarsProcessed: calendarUrls.length - errors.length,
        calendarsWithErrors: errors.length
      }
    });
    
  } catch (error) {
    console.error('Errore nel server:', error);
    res.status(500).json({
      success: false,
      error: 'Errore interno del server',
      details: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Overbooking Shield API'
  });
});

app.listen(PORT, () => {
  console.log(`🛡️  Overbooking Shield Server avviato sulla porta ${PORT}`);
  console.log(`📡 API disponibile su http://localhost:${PORT}/api`);
});