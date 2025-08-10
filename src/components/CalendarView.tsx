import React from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { it } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';

// Configurazione localizzatore italiano
const locales = {
  'it': it,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

// Funzione per determinare il colore dell'evento basato sulla fonte
function getEventColor(sourceUrl: string): string {
  if (sourceUrl.includes('airbnb')) {
    return '#FF5A5F'; // Rosso Airbnb
  } else if (sourceUrl.includes('booking')) {
    return '#003580'; // Blu Booking.com
  } else {
    return '#10B981'; // Verde per siti personali
  }
}

// Interfacce TypeScript
interface Event {
  id: string;
  title: string;
  start: Date;
  end: Date;
  source: string;
  platform?: string;
  description?: string;
  location?: string;
}

interface CalendarViewProps {
  events: Event[];
}

// Funzione per ottenere l'icona della piattaforma
function getPlatformIcon(source: string): { letter: string, bgColor: string, textColor: string } {
  if (source.includes('booking')) {
    return { letter: 'B', bgColor: '#003580', textColor: 'white' };
  } else if (source.includes('airbnb')) {
    return { letter: 'A', bgColor: '#FF5A5F', textColor: 'white' };
  } else {
    return { letter: 'P', bgColor: '#10B981', textColor: 'white' };
  }
}

// Componente personalizzato per gli eventi
const EventComponent: React.FC<{ event: Event }> = ({ event }) => {
  const backgroundColor = getEventColor(event.source);
  const platformIcon = getPlatformIcon(event.source);
  
  return (
    <div 
      className="rbc-event-content" 
      style={{ 
        backgroundColor,
        color: 'white',
        padding: '2px 4px',
        borderRadius: '4px',
        fontSize: '11px',
        fontWeight: '500',
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        minHeight: '20px'
      }}
    >
      {/* Icona rotonda della piattaforma */}
      <div
        style={{
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          backgroundColor: platformIcon.bgColor,
          color: platformIcon.textColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '10px',
          fontWeight: 'bold',
          flexShrink: 0,
          border: '1px solid rgba(255,255,255,0.3)'
        }}
      >
        {platformIcon.letter}
      </div>
      
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <div style={{ 
          whiteSpace: 'nowrap', 
          overflow: 'hidden', 
          textOverflow: 'ellipsis',
          lineHeight: '1.2'
        }}>
          {event.title.replace('Prenotazione ', '')}
        </div>
        {event.location && (
          <div style={{ fontSize: '9px', opacity: 0.9, lineHeight: '1' }}>
            📍 {event.location}
          </div>
        )}
      </div>
    </div>
  );
};

// Componente per la vista agenda
const AgendaEvent: React.FC<{ event: Event }> = ({ event }) => {
  const platformIcon = getPlatformIcon(event.source);
  
  return (
    <div className="flex items-center space-x-3">
      {/* Icona piattaforma più grande per agenda */}
      <div
        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold"
        style={{ 
          backgroundColor: platformIcon.bgColor, 
          color: platformIcon.textColor,
          border: '2px solid rgba(255,255,255,0.2)'
        }}
      >
        {platformIcon.letter}
      </div>
      
      <div className="flex-1">
        <div className="font-semibold">{event.title}</div>
        {event.description && (
          <div className="text-sm text-gray-600">{event.description}</div>
        )}
        {event.location && (
          <div className="text-sm text-gray-500">📍 {event.location}</div>
        )}
        <div className="text-xs text-gray-400 mt-1">
          Piattaforma: {event.platform || (event.source.includes('booking') ? 'Booking.com' : event.source.includes('airbnb') ? 'Airbnb' : 'Altro')}
        </div>
      </div>
    </div>
  );
};

const CalendarView: React.FC<CalendarViewProps> = ({ events }) => {
  // Calendar is always light theme regardless of app theme
  // Formatta gli eventi per react-big-calendar
  const formattedEvents = events.map(event => ({
    ...event,
    start: new Date(event.start),
    end: new Date(event.end),
  }));

  // Messaggi personalizzati in italiano
  const messages = {
    allDay: 'Tutto il giorno',
    previous: 'Precedente',
    next: 'Successivo',
    today: 'Oggi',
    month: 'Mese',
    week: 'Settimana',
    day: 'Giorno',
    agenda: 'Agenda',
    date: 'Data',
    time: 'Ora',
    event: 'Evento',
    noEventsInRange: 'Nessun evento in questo periodo',
    showMore: (total: number) => `+ Altri ${total}`,
  };

  // Stili personalizzati per il calendario
  const eventStyleGetter = (event: Event) => {
    const backgroundColor = getEventColor(event.source);
    
    return {
      style: {
        backgroundColor,
        borderRadius: '5px',
        opacity: 0.8,
        color: 'white',
        border: '0px',
        display: 'block',
        fontSize: '12px',
        padding: '2px 5px'
      }
    };
  };

  return (
    <div className="calendar-container">
      {/* Legenda */}
      <div className="mb-6 p-4 rounded-lg bg-gray-100 border border-gray-200">
        <h4 className="font-semibold mb-3 text-gray-800">Legenda Canali:</h4>
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center space-x-3">
            <div 
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ backgroundColor: '#FF5A5F', border: '1px solid rgba(255,255,255,0.3)' }}
            >
              A
            </div>
            <span className="text-sm font-medium text-gray-800">Airbnb</span>
          </div>
          <div className="flex items-center space-x-3">
            <div 
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ backgroundColor: '#003580', border: '1px solid rgba(255,255,255,0.3)' }}
            >
              B
            </div>
            <span className="text-sm font-medium text-gray-800">Booking.com</span>
          </div>
          <div className="flex items-center space-x-3">
            <div 
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ backgroundColor: '#10B981', border: '1px solid rgba(255,255,255,0.3)' }}
            >
              P
            </div>
            <span className="text-sm font-medium text-gray-800">Sito Personale</span>
          </div>
        </div>
      </div>

      {/* Calendario */}
      <div style={{ height: '600px' }} className="rounded-lg overflow-hidden border border-gray-300 bg-gray-50">
        <Calendar
          localizer={localizer}
          events={formattedEvents}
          startAccessor="start"
          endAccessor="end"
          messages={messages}
          culture="it"
          eventPropGetter={eventStyleGetter}
          components={{
            event: EventComponent,
            agenda: {
              event: AgendaEvent
            }
          }}
          views={['month', 'week', 'day', 'agenda']}
          defaultView="month"
          popup
          popupOffset={{ x: 30, y: 20 }}
          tooltipAccessor={(event: Event) => 
            `${event.title}\n${format(event.start, 'dd/MM/yyyy HH:mm', { locale: it })} - ${format(event.end, 'dd/MM/yyyy HH:mm', { locale: it })}\nFonte: ${event.source}`
          }
          className="rbc-calendar-custom"
        />
      </div>

      {/* Statistiche eventi */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg text-center bg-gray-100 border border-gray-200">
          <div className="text-2xl font-bold text-gray-700">{events.length}</div>
          <div className="text-sm text-gray-600">Eventi Totali</div>
        </div>
        <div className="p-4 rounded-lg text-center bg-gray-100 border border-gray-200">
          <div className="text-2xl font-bold text-blue-600">
            {new Set(events.map(e => e.source)).size}
          </div>
          <div className="text-sm text-gray-600">Canali Attivi</div>
        </div>
        <div className="p-4 rounded-lg text-center bg-gray-100 border border-gray-200">
          <div className="text-2xl font-bold text-green-600">
            {events.filter(e => new Date(e.end) > new Date()).length}
          </div>
          <div className="text-sm text-gray-600">Prenotazioni Future</div>
        </div>
      </div>

      {/* Stili CSS personalizzati per il calendario */}
      <style jsx global>{`
        .rbc-calendar-custom {
          font-family: inherit;
          background-color: #f9fafb;
        }
        
        .rbc-header {
          background-color: #f3f4f6;
          font-weight: 600;
          color: #374151;
          border-bottom: 1px solid #d1d5db;
          padding: 12px 6px;
        }
        
        .rbc-month-view {
          border: 1px solid #d1d5db;
          background-color: #f9fafb;
        }
        
        .rbc-date-cell {
          background-color: #ffffff;
          border: 1px solid #e5e7eb;
        }
        
        .rbc-off-range-bg {
          background-color: #f3f4f6;
        }
        
        .rbc-today {
          background-color: #dbeafe !important;
          border: 2px solid #3b82f6 !important;
        }
        
        .rbc-event {
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          border: none;
          border-radius: 6px;
          font-weight: 600;
        }
        
        .rbc-event:hover {
          opacity: 1 !important;
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
          transition: all 0.2s ease;
        }
        
        .rbc-toolbar {
          margin-bottom: 20px;
          padding: 15px;
          background-color: #f3f4f6;
          border-radius: 8px;
          border: 1px solid #d1d5db;
        }
        
        .rbc-toolbar button {
          background-color: #ffffff;
          border: 1px solid #d1d5db;
          color: #374151;
          padding: 8px 16px;
          border-radius: 6px;
          font-weight: 500;
          transition: all 0.2s ease;
        }
        
        .rbc-toolbar button:hover {
          background-color: #f9fafb;
          border-color: #9ca3af;
        }
        
        .rbc-toolbar button.rbc-active {
          background-color: #3b82f6;
          border-color: #3b82f6;
          color: white;
        }
        
        .rbc-agenda-view {
          background-color: #ffffff;
        }
        
        .rbc-agenda-view table {
          border-collapse: collapse;
          background-color: #ffffff;
        }
        
        .rbc-agenda-view td {
          padding: 12px;
          border-bottom: 1px solid #e5e7eb;
          background-color: #ffffff;
        }
        
        .rbc-agenda-view .rbc-header {
          background-color: #f9fafb;
        }
      `}</style>
    </div>
  );
};

export default CalendarView;