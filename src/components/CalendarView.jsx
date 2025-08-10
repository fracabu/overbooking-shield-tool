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
function getEventColor(sourceUrl) {
  if (sourceUrl.includes('airbnb')) {
    return '#FF5A5F'; // Rosso Airbnb
  } else if (sourceUrl.includes('booking')) {
    return '#003580'; // Blu Booking.com
  } else {
    return '#10B981'; // Verde per siti personali
  }
}

// Componente personalizzato per gli eventi
const EventComponent = ({ event }) => {
  const backgroundColor = getEventColor(event.source);
  
  return (
    <div 
      className="rbc-event-content" 
      style={{ 
        backgroundColor,
        color: 'white',
        padding: '2px 4px',
        borderRadius: '3px',
        fontSize: '12px',
        fontWeight: '500'
      }}
    >
      <strong>{event.title}</strong>
      {event.location && (
        <div style={{ fontSize: '10px', opacity: 0.9 }}>
          📍 {event.location}
        </div>
      )}
    </div>
  );
};

// Componente per la vista agenda
const AgendaEvent = ({ event }) => {
  const backgroundColor = getEventColor(event.source);
  
  return (
    <div className="flex items-center space-x-3">
      <div 
        className="w-4 h-4 rounded-full flex-shrink-0"
        style={{ backgroundColor }}
      ></div>
      <div className="flex-1">
        <div className="font-semibold">{event.title}</div>
        {event.description && (
          <div className="text-sm text-gray-600">{event.description}</div>
        )}
        {event.location && (
          <div className="text-sm text-gray-500">📍 {event.location}</div>
        )}
        <div className="text-xs text-gray-400 mt-1">
          Fonte: {event.source.length > 50 ? '...' + event.source.slice(-30) : event.source}
        </div>
      </div>
    </div>
  );
};

const CalendarView = ({ events }) => {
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
    showMore: total => `+ Altri ${total}`,
  };

  // Stili personalizzati per il calendario
  const eventStyleGetter = (event) => {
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
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-700 mb-3">Legenda Canali:</h4>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <span className="text-sm">Airbnb</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-blue-800"></div>
            <span className="text-sm">Booking.com</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <span className="text-sm">Sito Personale</span>
          </div>
        </div>
      </div>

      {/* Calendario */}
      <div style={{ height: '600px' }} className="border border-gray-200 rounded-lg overflow-hidden">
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
          tooltipAccessor={(event) => 
            `${event.title}\n${format(event.start, 'dd/MM/yyyy HH:mm', { locale: it })} - ${format(event.end, 'dd/MM/yyyy HH:mm', { locale: it })}\nFonte: ${event.source}`
          }
          className="rbc-calendar-custom"
        />
      </div>

      {/* Statistiche eventi */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-gray-600">{events.length}</div>
          <div className="text-sm text-gray-500">Eventi Totali</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-blue-600">
            {new Set(events.map(e => e.source)).size}
          </div>
          <div className="text-sm text-gray-500">Canali Attivi</div>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg text-center">
          <div className="text-2xl font-bold text-green-600">
            {events.filter(e => new Date(e.end) > new Date()).length}
          </div>
          <div className="text-sm text-gray-500">Prenotazioni Future</div>
        </div>
      </div>

      {/* Stili CSS personalizzati per il calendario */}
      <style jsx global>{`
        .rbc-calendar-custom {
          font-family: inherit;
        }
        
        .rbc-header {
          background-color: #f8fafc;
          font-weight: 600;
          color: #374151;
          border-bottom: 1px solid #e5e7eb;
          padding: 12px 6px;
        }
        
        .rbc-month-view {
          border: 1px solid #e5e7eb;
        }
        
        .rbc-today {
          background-color: #fef3c7 !important;
        }
        
        .rbc-event {
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .rbc-event:hover {
          opacity: 1 !important;
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          transition: all 0.2s ease;
        }
        
        .rbc-toolbar {
          margin-bottom: 20px;
          padding: 15px;
          background-color: #f8fafc;
          border-radius: 8px;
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
          background-color: #f3f4f6;
          border-color: #9ca3af;
        }
        
        .rbc-toolbar button.rbc-active {
          background-color: #3b82f6;
          border-color: #3b82f6;
          color: white;
        }
        
        .rbc-agenda-view table {
          border-collapse: collapse;
        }
        
        .rbc-agenda-view td {
          padding: 12px;
          border-bottom: 1px solid #e5e7eb;
        }
      `}</style>
    </div>
  );
};

export default CalendarView;