import React, { useState } from 'react';
import { Shield, AlertTriangle, Plus, Trash2, Calendar, CheckCircle, Loader } from 'lucide-react';
import CalendarView from './components/CalendarView';
import axios from 'axios';

function App() {
  const [calendarUrls, setCalendarUrls] = useState(['', '']);
  const [events, setEvents] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState([]);
  const [summary, setSummary] = useState(null);

  const addCalendarField = () => {
    setCalendarUrls([...calendarUrls, '']);
  };

  const removeCalendarField = (index) => {
    if (calendarUrls.length > 1) {
      setCalendarUrls(calendarUrls.filter((_, i) => i !== index));
    }
  };

  const updateCalendarUrl = (index, value) => {
    const newUrls = [...calendarUrls];
    newUrls[index] = value;
    setCalendarUrls(newUrls);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validUrls = calendarUrls.filter(url => url.trim() !== '');
    if (validUrls.length === 0) {
      alert('Inserisci almeno un URL di calendario valido');
      return;
    }

    setIsLoading(true);
    setEvents([]);
    setAlerts([]);
    setErrors([]);
    setSummary(null);

    try {
      const response = await axios.post('http://localhost:5005/api/check-calendars', {
        calendarUrls: validUrls
      });

      if (response.data.success) {
        setEvents(response.data.allEvents);
        setAlerts(response.data.overbookingAlerts);
        setErrors(response.data.errors);
        setSummary(response.data.summary);
      } else {
        alert('Errore nel processare i calendari');
      }
    } catch (error) {
      console.error('Errore nella chiamata API:', error);
      alert('Errore di connessione al server. Assicurati che il server sia avviato.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Shield className="w-12 h-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-800">
              Overbooking Shield
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Proteggi la tua attività rilevando automaticamente sovrapposizioni 
            tra prenotazioni su diversi canali di vendita
          </p>
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
            <Calendar className="w-6 h-6 mr-2 text-blue-600" />
            Collegamenti Calendari
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {calendarUrls.map((url, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Calendario {index + 1}
                  </label>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => updateCalendarUrl(index, e.target.value)}
                    placeholder="https://example.com/calendar.ics"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  />
                </div>
                {calendarUrls.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeCalendarField(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
            
            <div className="flex gap-3">
              <button
                type="button"
                onClick={addCalendarField}
                className="flex items-center gap-2 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Aggiungi Canale
              </button>
              
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <Loader className="w-4 h-4 animate-spin" />
                ) : (
                  <Shield className="w-4 h-4" />
                )}
                {isLoading ? 'Controllo...' : 'Controlla Sovrapposizioni'}
              </button>
            </div>
          </form>
        </div>

        {/* Summary Section */}
        {summary && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Riepilogo Analisi</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{summary.totalEvents}</div>
                <div className="text-sm text-gray-600">Eventi Totali</div>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">{summary.totalConflicts}</div>
                <div className="text-sm text-gray-600">Conflitti</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{summary.calendarsProcessed}</div>
                <div className="text-sm text-gray-600">Calendari OK</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">{summary.calendarsWithErrors}</div>
                <div className="text-sm text-gray-600">Errori</div>
              </div>
            </div>
          </div>
        )}

        {/* Alerts Section */}
        {alerts.length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-6 mb-8">
            <div className="flex items-center mb-4">
              <AlertTriangle className="w-6 h-6 text-red-600 mr-2" />
              <h3 className="text-xl font-semibold text-red-800">
                ATTENZIONE: Rilevato Overbooking!
              </h3>
            </div>
            <div className="space-y-4">
              {alerts.map((alert, index) => (
                <div key={alert.id} className="bg-white rounded-lg p-4 border border-red-200">
                  <h4 className="font-semibold text-red-800 mb-2">
                    Conflitto #{index + 1}: {alert.message}
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className="bg-red-50 p-3 rounded">
                      <strong>Evento A:</strong> {alert.eventA.title}<br />
                      <strong>Dal:</strong> {new Date(alert.eventA.start).toLocaleDateString('it-IT')}<br />
                      <strong>Al:</strong> {new Date(alert.eventA.end).toLocaleDateString('it-IT')}<br />
                      <strong>Fonte:</strong> <span className="text-xs">{alert.eventA.source}</span>
                    </div>
                    <div className="bg-red-50 p-3 rounded">
                      <strong>Evento B:</strong> {alert.eventB.title}<br />
                      <strong>Dal:</strong> {new Date(alert.eventB.start).toLocaleDateString('it-IT')}<br />
                      <strong>Al:</strong> {new Date(alert.eventB.end).toLocaleDateString('it-IT')}<br />
                      <strong>Fonte:</strong> <span className="text-xs">{alert.eventB.source}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Success Message */}
        {events.length > 0 && alerts.length === 0 && (
          <div className="bg-green-50 border-l-4 border-green-500 rounded-xl p-6 mb-8">
            <div className="flex items-center">
              <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
              <h3 className="text-xl font-semibold text-green-800">
                Tutto OK! Nessuna sovrapposizione rilevata
              </h3>
            </div>
          </div>
        )}

        {/* Errors Section */}
        {errors.length > 0 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-semibold text-yellow-800 mb-3">
              Avvisi durante l'elaborazione:
            </h3>
            <ul className="space-y-2">
              {errors.map((error, index) => (
                <li key={index} className="text-sm text-yellow-700">
                  <strong>URL:</strong> {error.url}<br />
                  <strong>Errore:</strong> {error.error}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Calendar Section */}
        {events.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6">
              Calendario Aggregato
            </h3>
            <CalendarView events={events} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;