import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Plus, Trash2, Calendar, CheckCircle, Loader, Moon, Sun, Star, Home } from 'lucide-react';
import CalendarView from './components/CalendarView';
import axios from 'axios';

function App() {
  // Authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('isLoggedIn');
    return saved ? JSON.parse(saved) : false;
  });
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  
  // Login form state
  const [loginForm, setLoginForm] = useState({
    username: '',
    password: ''
  });
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  
  // App state
  const [calendarUrls, setCalendarUrls] = useState(['', '']);
  const [events, setEvents] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState([]);
  const [summary, setSummary] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('isLoggedIn', JSON.stringify(isLoggedIn));
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }
  }, [isLoggedIn, user]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');

    // Simple credential validation (in real app, this would be API call)
    if (loginForm.username === 'demo' && loginForm.password === 'demo123') {
      const userData = {
        username: loginForm.username,
        name: 'Demo User'
      };
      setUser(userData);
      setIsLoggedIn(true);
    } else {
      setLoginError('Credenziali non valide. Usa demo/demo123');
    }
    
    setLoginLoading(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    // Reset app state
    setCalendarUrls(['', '']);
    setEvents([]);
    setAlerts([]);
    setErrors([]);
    setSummary(null);
  };

  const updateLoginForm = (field, value) => {
    setLoginForm(prev => ({ ...prev, [field]: value }));
    setLoginError(''); // Clear error when user types
  };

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

  // Render login screen if not logged in
  if (!isLoggedIn) {
    return (
      <div className={`h-screen relative overflow-hidden transition-colors duration-300 flex items-center justify-center ${
        darkMode 
          ? 'bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900' 
          : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
      }`}>
        {/* Theme Toggle */}
        <div className="absolute bottom-4 right-4 z-10">
          <button
            onClick={toggleDarkMode}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors border ${
              darkMode 
                ? 'bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700' 
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 shadow-lg'
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="text-sm">{darkMode ? 'Modalità Chiara' : 'Modalità Scura'}</span>
          </button>
        </div>

        <div className="container mx-auto px-4 max-w-7xl relative">
          {/* Privacy Badge - Above Panel Top Left */}
          <div className="absolute top-0 -left-6 z-30">
            <div className="bg-green-500 text-white px-8 py-3 transform -rotate-45 -translate-x-4 -translate-y-1 shadow-xl relative">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span className="text-sm font-bold">PRIVACY</span>
              </div>
            </div>
          </div>

          {/* Free Badge - Above Panel Top Right */}
          <div className="absolute top-0 -right-6 z-30">
            <div className="bg-purple-500 text-white px-8 py-3 transform rotate-45 translate-x-4 -translate-y-1 shadow-xl relative">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4" />
                <span className="text-sm font-bold">FREE</span>
              </div>
            </div>
          </div>

          {/* Central Panel Container */}
          <div className={`max-w-7xl mx-auto rounded-3xl shadow-2xl border backdrop-blur-sm relative overflow-hidden ${
            darkMode 
              ? 'bg-gray-800/95 border-gray-700' 
              : 'bg-white/95 border-gray-200'
          }`}>

            <div className="p-6 pt-12">
              {/* Header Inside Panel */}
              <div className="text-center mb-8">
                <div className="flex items-center justify-center mb-4">
                  <Shield className={`w-12 h-12 mr-3 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h1 className={`text-3xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  Overbooking Shield
                </h1>
                <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Rilevamento Automatico Sovrapposizioni • per Tutti i Canali di Prenotazione
                </p>
              </div>
              
              {/* Main Layout */}
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="space-y-4">
                  {/* Come Funziona Button */}
                  <div className={`rounded-xl p-4 text-center border ${
                    darkMode 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 border-blue-500' 
                      : 'bg-gradient-to-r from-blue-500 to-blue-600 border-blue-400 shadow-lg'
                  }`}>
                    <div className="flex items-center justify-center">
                      <Calendar className={`w-5 h-5 mr-2 ${darkMode ? 'text-blue-200' : 'text-blue-100'}`} />
                      <h3 className="text-base font-semibold text-white">Come Funziona</h3>
                    </div>
                  </div>
                  
                  {/* Email Request */}
                  <div className="text-center space-y-3">
                    <div className={`flex items-center justify-center space-x-2 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                      <span className={`w-3 h-3 rounded-full flex items-center justify-center ${
                        darkMode ? 'bg-blue-400' : 'bg-blue-600'
                      }`}>
                        <span className="text-xs text-white">📧</span>
                      </span>
                      <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>Credenziali inviate immediatamente</span>
                    </div>
                    <div className="text-center">
                      <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>via email</span>
                    </div>
                    
                    <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2.5 px-4 rounded-xl font-semibold hover:from-orange-600 hover:to-red-600 transition-all shadow-lg text-sm">
                      📧 Richiedi Credenziali
                    </button>
                    
                    <p className={`text-xs ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                      Scrivi a <span className="underline">info@ospitly.it</span>
                    </p>
                  </div>
                </div>

                {/* Center Column */}
                <div className="space-y-4">
                  {/* Privacy Section */}
                  <div className={`rounded-xl p-4 border ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600' 
                      : 'bg-gray-50 border-gray-200'
                  }`}>
                    <div className="flex items-center mb-3">
                      <CheckCircle className={`w-5 h-5 mr-2 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
                      <h3 className={`text-base font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Massima Privacy Garantita</h3>
                    </div>
                    
                    <ul className={`space-y-2 text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                      <li className="flex items-center">
                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${darkMode ? 'bg-green-400' : 'bg-green-600'}`}></span>
                        File elaborati solo nel browser
                      </li>
                      <li className="flex items-center">
                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${darkMode ? 'bg-green-400' : 'bg-green-600'}`}></span>
                        Nessun invio a server esterni
                      </li>
                      <li className="flex items-center">
                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${darkMode ? 'bg-green-400' : 'bg-green-600'}`}></span>
                        Zero tracciamento dati
                      </li>
                      <li className="flex items-center">
                        <span className={`w-1.5 h-1.5 rounded-full mr-2 ${darkMode ? 'bg-green-400' : 'bg-green-600'}`}></span>
                        Conforme GDPR
                      </li>
                    </ul>
                  </div>

                  {/* 100% Gratuito Section */}
                  <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 border border-purple-500 rounded-xl p-4">
                    <div className="flex items-center mb-3">
                      <div className="w-6 h-6 bg-purple-500 rounded-lg flex items-center justify-center mr-2">
                        <Star className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-base font-semibold text-white">100% Gratuito Sempre</h3>
                    </div>
                    
                    <ul className="space-y-1.5 text-purple-100 mb-3 text-sm">
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-purple-300 rounded-full mr-2"></span>
                        Nessun costo nascosto
                      </li>
                      <li className="flex items-center">
                        <span className="w-1.5 h-1.5 bg-purple-300 rounded-full mr-2"></span>
                        Zero commissioni sui calcoli
                      </li>
                    </ul>
                    
                    <div className={`rounded-lg p-2 text-center ${
                      darkMode ? 'bg-orange-600' : 'bg-orange-500'
                    }`}>
                      <div className={`font-bold text-xs flex items-center justify-center space-x-1 ${
                        darkMode ? 'text-white' : 'text-white'
                      }`}>
                        <Home className="w-3 h-3" />
                        <span>• TUTTI I CANALI DI PRENOTAZIONE</span>
                      </div>
                    </div>
                    
                    <p className="text-purple-200 text-xs mt-2">
                      • Controllo illimitato
                    </p>
                  </div>
                </div>

                {/* Right Column - Login Form */}
                <div className="space-y-3">
                  <form onSubmit={handleLogin} className="space-y-3">
                    <div>
                      <label className={`block font-medium mb-1.5 text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>Username</label>
                      <input
                        type="text"
                        value={loginForm.username}
                        onChange={(e) => updateLoginForm('username', e.target.value)}
                        placeholder="Inserisci username"
                        className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                          darkMode 
                            ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' 
                            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                        }`}
                        required
                      />
                    </div>
                    
                    <div>
                      <label className={`block font-medium mb-1.5 text-sm ${darkMode ? 'text-white' : 'text-gray-800'}`}>Password</label>
                      <input
                        type="password"
                        value={loginForm.password}
                        onChange={(e) => updateLoginForm('password', e.target.value)}
                        placeholder="Inserisci password"
                        className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                          darkMode 
                            ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' 
                            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                        }`}
                        required
                      />
                    </div>
                    
                    {loginError && (
                      <div className={`border px-3 py-2 rounded-lg text-sm ${
                        darkMode 
                          ? 'bg-red-900/20 border-red-500 text-red-400' 
                          : 'bg-red-50 border-red-300 text-red-700'
                      }`}>
                        {loginError}
                      </div>
                    )}
                    
                    <button
                      type="submit"
                      disabled={loginLoading}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg flex items-center justify-center space-x-2 text-sm"
                    >
                      {loginLoading ? (
                        <Loader className="w-4 h-4 animate-spin" />
                      ) : (
                        <Shield className="w-4 h-4" />
                      )}
                      <span>{loginLoading ? 'Accesso...' : 'Accedi al Sistema'}</span>
                    </button>
                  </form>
                  
                  {/* Demo Credentials Info */}
                  <div className={`border px-3 py-2.5 rounded-lg text-xs ${
                    darkMode 
                      ? 'bg-blue-900/20 border-blue-500 text-blue-400' 
                      : 'bg-blue-50 border-blue-300 text-blue-700'
                  }`}>
                    <div className="font-semibold mb-1">Credenziali Demo:</div>
                    <div>Username: <span className="font-mono">demo</span></div>
                    <div>Password: <span className="font-mono">demo123</span></div>
                  </div>
                </div>
              </div>
              
              {/* Footer Inside Panel */}
              <div className="text-center mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <p className={`text-sm italic flex items-center justify-center space-x-2 ${
                  darkMode ? 'text-gray-500' : 'text-gray-600'
                }`}>
                  <Home className="w-4 h-4" />
                  <span>Made by hosts, for hosts</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main App Screen (after login)
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
      {/* Header with User Info and Logout */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Shield className="w-8 h-8 text-blue-400" />
            <div>
              <h1 className="text-xl font-bold text-white">Overbooking Shield</h1>
              <p className="text-sm text-gray-400">Benvenuto, {user?.name || user?.username}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors"
            >
              <Sun className="w-4 h-4" />
              <span className="text-sm">Tema Chiaro</span>
            </button>
            
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Dashboard Controllo Sovrapposizioni
          </h2>
          <p className="text-gray-300">
            Monitora i tuoi calendari di prenotazione in tempo reale
          </p>
        </div>

        {/* Calendar Form Section */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mb-8">
          <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
            <Calendar className="w-6 h-6 text-blue-400 mr-2" />
            Collegamenti Calendari
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {calendarUrls.map((url, index) => (
              <div key={index}>
                <label className={`block font-medium mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-800'
                }`}>Calendario {index + 1}</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => updateCalendarUrl(index, e.target.value)}
                    placeholder="https://example.com/calendar.ics"
                    className={`flex-1 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                    }`}
                  />
                  {calendarUrls.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeCalendarField(index)}
                      className={`px-3 py-3 rounded-xl transition-colors ${
                        darkMode 
                          ? 'text-red-400 hover:bg-red-900/20' 
                          : 'text-red-600 hover:bg-red-50'
                      }`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={addCalendarField}
                className={`flex items-center gap-2 px-4 py-2 border rounded-xl transition-colors ${
                  darkMode 
                    ? 'text-blue-400 border-blue-400 hover:bg-blue-900/20' 
                    : 'text-blue-600 border-blue-600 hover:bg-blue-50'
                }`}
              >
                <Plus className="w-4 h-4" />
                <span>Aggiungi Canale</span>
              </button>
              
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center gap-2 px-8 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
              >
                {isLoading ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  <Shield className="w-5 h-5" />
                )}
                <span>{isLoading ? 'Controllo...' : 'Controlla Sovrapposizioni'}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Summary Section */}
        {summary && (
          <div className={`rounded-xl shadow-lg p-6 mb-8 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'}`}>
            <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Riepilogo Analisi</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className={`text-center p-4 rounded-lg ${
                darkMode ? 'bg-blue-900/20 border border-blue-800' : 'bg-blue-50'
              }`}>
                <div className={`text-2xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>{summary.totalEvents}</div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Eventi Totali</div>
              </div>
              <div className={`text-center p-4 rounded-lg ${
                darkMode ? 'bg-red-900/20 border border-red-800' : 'bg-red-50'
              }`}>
                <div className={`text-2xl font-bold ${darkMode ? 'text-red-400' : 'text-red-600'}`}>{summary.totalConflicts}</div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Conflitti</div>
              </div>
              <div className={`text-center p-4 rounded-lg ${
                darkMode ? 'bg-green-900/20 border border-green-800' : 'bg-green-50'
              }`}>
                <div className={`text-2xl font-bold ${darkMode ? 'text-green-400' : 'text-green-600'}`}>{summary.calendarsProcessed}</div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Calendari OK</div>
              </div>
              <div className={`text-center p-4 rounded-lg ${
                darkMode ? 'bg-yellow-900/20 border border-yellow-800' : 'bg-yellow-50'
              }`}>
                <div className={`text-2xl font-bold ${darkMode ? 'text-yellow-400' : 'text-yellow-600'}`}>{summary.calendarsWithErrors}</div>
                <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Errori</div>
              </div>
            </div>
          </div>
        )}

        {/* Alerts Section */}
        {alerts.length > 0 && (
          <div className={`border-l-4 border-red-500 rounded-xl p-6 mb-8 ${
            darkMode ? 'bg-red-900/20 border border-red-800' : 'bg-red-50'
          }`}>
            <div className="flex items-center mb-4">
              <AlertTriangle className={`w-6 h-6 mr-2 ${darkMode ? 'text-red-400' : 'text-red-600'}`} />
              <h3 className={`text-xl font-semibold ${darkMode ? 'text-red-300' : 'text-red-800'}`}>
                ATTENZIONE: Rilevato Overbooking!
              </h3>
            </div>
            <div className="space-y-4">
              {alerts.map((alert, index) => (
                <div key={alert.id} className={`rounded-lg p-4 border ${
                  darkMode 
                    ? 'bg-gray-700 border-red-700' 
                    : 'bg-white border-red-200'
                }`}>
                  <h4 className={`font-semibold mb-2 ${darkMode ? 'text-red-300' : 'text-red-800'}`}>
                    Conflitto #{index + 1}: {alert.message}
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div className={`p-3 rounded ${
                      darkMode ? 'bg-red-900/30' : 'bg-red-50'
                    }`}>
                      <strong className={darkMode ? 'text-red-300' : 'text-red-800'}>Evento A:</strong> {alert.eventA.title}<br />
                      <strong className={darkMode ? 'text-red-300' : 'text-red-800'}>Dal:</strong> {new Date(alert.eventA.start).toLocaleDateString('it-IT')}<br />
                      <strong className={darkMode ? 'text-red-300' : 'text-red-800'}>Al:</strong> {new Date(alert.eventA.end).toLocaleDateString('it-IT')}<br />
                      <strong className={darkMode ? 'text-red-300' : 'text-red-800'}>Fonte:</strong> <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{alert.eventA.source}</span>
                    </div>
                    <div className={`p-3 rounded ${
                      darkMode ? 'bg-red-900/30' : 'bg-red-50'
                    }`}>
                      <strong className={darkMode ? 'text-red-300' : 'text-red-800'}>Evento B:</strong> {alert.eventB.title}<br />
                      <strong className={darkMode ? 'text-red-300' : 'text-red-800'}>Dal:</strong> {new Date(alert.eventB.start).toLocaleDateString('it-IT')}<br />
                      <strong className={darkMode ? 'text-red-300' : 'text-red-800'}>Al:</strong> {new Date(alert.eventB.end).toLocaleDateString('it-IT')}<br />
                      <strong className={darkMode ? 'text-red-300' : 'text-red-800'}>Fonte:</strong> <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{alert.eventB.source}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Success Message */}
        {events.length > 0 && alerts.length === 0 && (
          <div className={`border-l-4 border-green-500 rounded-xl p-6 mb-8 ${
            darkMode ? 'bg-green-900/20 border border-green-800' : 'bg-green-50'
          }`}>
            <div className="flex items-center">
              <CheckCircle className={`w-6 h-6 mr-2 ${darkMode ? 'text-green-400' : 'text-green-600'}`} />
              <h3 className={`text-xl font-semibold ${darkMode ? 'text-green-300' : 'text-green-800'}`}>
                Tutto OK! Nessuna sovrapposizione rilevata
              </h3>
            </div>
          </div>
        )}

        {/* Errors Section */}
        {errors.length > 0 && (
          <div className={`border-l-4 border-yellow-500 rounded-xl p-6 mb-8 ${
            darkMode ? 'bg-yellow-900/20 border border-yellow-800' : 'bg-yellow-50'
          }`}>
            <h3 className={`text-lg font-semibold mb-3 ${darkMode ? 'text-yellow-300' : 'text-yellow-800'}`}>
              Avvisi durante l'elaborazione:
            </h3>
            <ul className="space-y-2">
              {errors.map((error, index) => (
                <li key={index} className={`text-sm ${darkMode ? 'text-yellow-300' : 'text-yellow-700'}`}>
                  <strong>URL:</strong> {error.url}<br />
                  <strong>Errore:</strong> {error.error}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Calendar Section */}
        {events.length > 0 && (
          <div className={`rounded-xl shadow-lg p-6 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'}`}>
            <h3 className={`text-2xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              Calendario Aggregato
            </h3>
            <CalendarView events={events} />
          </div>
        )}
        {/* Footer */}
        <div className="text-center mt-12">
          <p className="text-gray-500 text-sm flex items-center justify-center space-x-2">
            <span className="w-4 h-4">🏠</span>
            <span>Made by hosts, for hosts</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
