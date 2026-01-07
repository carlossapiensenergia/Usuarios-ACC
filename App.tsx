
import React, { useState, useEffect, useCallback } from 'react';
import { Step, FileState, UserData, Registration } from './types';
import FileUpload from './components/FileUpload';
import AdminDashboard from './components/AdminDashboard';
import { extractDataFromDocuments } from './services/geminiService';

const STORAGE_KEY = 'sapiens_registrations_v1';

const App: React.FC = () => {
  const [step, setStep] = useState<Step>('welcome');
  const [files, setFiles] = useState<FileState>({ factura: null, dniFront: null, dniBack: null });
  const [loadingMessage, setLoadingMessage] = useState('');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [formData, setFormData] = useState<UserData>({
    nombre: '',
    apellidos: '',
    direccion: '',
    dni: '',
    cups: '',
    iban: '',
    potenciaNecesaria: ''
  });

  // Load from storage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setRegistrations(JSON.parse(saved));
    } catch (e) {
      console.error("Failed to load registrations", e);
    }
  }, []);

  const handleProcessData = async () => {
    setStep('processing');
    setLoadingMessage('Nuestra IA está digitalizando tus documentos...');
    
    try {
      const extracted = await extractDataFromDocuments(files.factura, files.dniFront, files.dniBack);
      
      setFormData(prev => ({
        ...prev,
        nombre: extracted.nombre || prev.nombre,
        apellidos: extracted.apellidos || prev.apellidos,
        direccion: extracted.direccion || prev.direccion,
        dni: extracted.dni || prev.dni,
        cups: extracted.cups || prev.cups,
        iban: extracted.iban || prev.iban,
      }));
      
      setStep('review');
    } catch (error) {
      console.error("AI processing failed:", error);
      // Fallback a revisión manual para no perder al usuario
      setStep('review');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    setLoadingMessage('Validando y guardando registro...');
    
    const newRegistration: Registration = {
      ...formData,
      id: crypto.randomUUID(),
      fecha: new Date().toISOString()
    };

    const updated = [newRegistration, ...registrations];
    setRegistrations(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    
    setTimeout(() => setStep('success'), 1500);
  };

  const clearDatabase = useCallback(() => {
    if (confirm("Se eliminarán todos los registros locales. ¿Continuar?")) {
      setRegistrations([]);
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-lime-200">
      {/* Navbar Minimalista */}
      <header className="bg-white border-b border-gray-100 py-5 px-6 md:px-12 flex justify-between items-center sticky top-0 z-50 backdrop-blur-md bg-white/80">
        <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setStep('welcome')}>
          <div className="w-10 h-10 bg-sapiens-green rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <span className="text-xl font-black text-gray-900 tracking-tight block leading-none">SAPIENS</span>
            <span className="text-[10px] font-bold text-sapiens-green uppercase tracking-[0.2em]">Energía</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setStep('admin')}
            className="hidden md:flex items-center text-xs font-bold text-gray-500 hover:text-sapiens-green transition-colors"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            GESTIÓN
          </button>
          <a href="https://sapiensenergia.es" target="_blank" rel="noreferrer" className="bg-gray-100 px-4 py-2 rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-200 transition-colors">
            WEB OFICIAL
          </a>
        </div>
      </header>

      {/* Hero / Main Area */}
      <main className="flex-grow flex items-center justify-center p-4 md:p-12 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
        
        {step === 'admin' ? (
          <AdminDashboard 
            registrations={registrations} 
            onBack={() => setStep('welcome')} 
            onClear={clearDatabase}
          />
        ) : (
          <div className="w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 overflow-hidden border border-gray-100 transition-all">
            
            {step === 'welcome' && (
              <div className="p-10 md:p-16 text-center animate-in slide-in-from-bottom-4 duration-700">
                <div className="mb-8 inline-flex items-center bg-lime-50 px-4 py-1.5 rounded-full border border-lime-100">
                   <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sapiens-green opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-sapiens-green"></span>
                  </span>
                  <span className="text-[10px] font-black text-sapiens-green uppercase tracking-wider">Instalación Abierta</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-[1.1] tracking-tighter">
                  Tu energía, <br/> <span className="text-sapiens-green underline decoration-lime-300">tus reglas.</span>
                </h1>
                <p className="text-gray-500 mb-10 text-lg leading-relaxed max-w-md mx-auto">
                  Súmate a la comunidad energética local. El proceso de asociación es 100% digital y asistido por IA.
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-10">
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-left">
                    <div className="text-2xl mb-1">⚡</div>
                    <div className="text-xs font-bold text-gray-900">Ahorro Directo</div>
                    <div className="text-[10px] text-gray-400">Hasta un 40% en tu factura</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 text-left">
                    <div className="text-2xl mb-1">🌱</div>
                    <div className="text-xs font-bold text-gray-900">Energía Limpia</div>
                    <div className="text-[10px] text-gray-400">100% renovable y local</div>
                  </div>
                </div>

                <button 
                  onClick={() => setStep('upload')}
                  className="group w-full bg-sapiens-green text-white font-black py-5 rounded-2xl hover-sapiens-green transition-all shadow-xl shadow-green-900/20 flex items-center justify-center space-x-2 overflow-hidden relative"
                >
                  <span className="relative z-10">QUIERO UNIRME AHORA</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            )}

            {step === 'upload' && (
              <div className="p-10 md:p-12 animate-in fade-in duration-500">
                <div className="flex justify-between items-center mb-10">
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight">Paso 1: Documentación</h2>
                  <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full uppercase">Progreso 50%</span>
                </div>
                <div className="space-y-6">
                  <FileUpload 
                    label="Tu última factura eléctrica" 
                    id="factura" 
                    onFileSelect={(b) => setFiles(f => ({ ...f, factura: b }))} 
                    preview={files.factura} 
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FileUpload 
                      label="DNI / NIE (Anverso)" 
                      id="dniFront" 
                      onFileSelect={(b) => setFiles(f => ({ ...f, dniFront: b }))} 
                      preview={files.dniFront} 
                    />
                    <FileUpload 
                      label="DNI / NIE (Reverso)" 
                      id="dniBack" 
                      onFileSelect={(b) => setFiles(f => ({ ...f, dniBack: b }))} 
                      preview={files.dniBack} 
                    />
                  </div>
                  <div className="pt-8 border-t border-gray-100">
                    <button 
                      disabled={!files.factura || !files.dniFront}
                      onClick={handleProcessData}
                      className="w-full bg-sapiens-green disabled:bg-gray-200 disabled:text-gray-400 text-white font-black py-5 rounded-2xl hover-sapiens-green transition-all shadow-xl shadow-green-900/10"
                    >
                      CONTINUAR CON ESCANEO IA
                    </button>
                    <button onClick={() => setStep('welcome')} className="w-full mt-4 text-gray-400 text-xs font-bold hover:text-gray-600 transition-colors">
                      CANCELAR REGISTRO
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 'processing' && (
              <div className="p-20 text-center animate-in zoom-in duration-500">
                <div className="relative w-24 h-24 mx-auto mb-10">
                   <div className="absolute inset-0 border-[6px] border-lime-50 rounded-full"></div>
                   <div className="absolute inset-0 border-[6px] border-sapiens-green border-t-transparent rounded-full animate-spin"></div>
                   <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-8 h-8 text-sapiens-green animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                   </div>
                </div>
                <h2 className="text-2xl font-black text-gray-900 mb-3">{loadingMessage}</h2>
                <p className="text-gray-400 text-sm max-w-xs mx-auto">Nuestro modelo Gemini Flash está extrayendo tus datos para que no tengas que escribirlos.</p>
              </div>
            )}

            {step === 'review' && (
              <div className="p-10 md:p-12 animate-in slide-in-from-right-4 duration-500">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight">Paso 2: Validación</h2>
                  <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-3 py-1 rounded-full uppercase">Progreso 90%</span>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-widest">Nombre</label>
                      <input 
                        type="text" required value={formData.nombre}
                        onChange={(e) => setFormData(f => ({ ...f, nombre: e.target.value }))}
                        className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sapiens-green outline-none font-medium"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-widest">Apellidos</label>
                      <input 
                        type="text" required value={formData.apellidos}
                        onChange={(e) => setFormData(f => ({ ...f, apellidos: e.target.value }))}
                        className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sapiens-green outline-none font-medium"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-widest">Dirección del Suministro</label>
                    <input 
                      type="text" required value={formData.direccion}
                      onChange={(e) => setFormData(f => ({ ...f, direccion: e.target.value }))}
                      className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sapiens-green outline-none font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-widest">Documento ID</label>
                      <input 
                        type="text" required value={formData.dni}
                        onChange={(e) => setFormData(f => ({ ...f, dni: e.target.value }))}
                        className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sapiens-green outline-none font-medium"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-widest">CUPS de la Factura</label>
                      <input 
                        type="text" required value={formData.cups}
                        onChange={(e) => setFormData(f => ({ ...f, cups: e.target.value }))}
                        className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sapiens-green outline-none font-mono font-bold text-sapiens-green"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] font-black text-gray-400 mb-1 uppercase tracking-widest">Cuenta Bancaria (IBAN)</label>
                    <input 
                      type="text" required value={formData.iban}
                      onChange={(e) => setFormData(f => ({ ...f, iban: e.target.value }))}
                      className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-sapiens-green outline-none font-mono"
                    />
                  </div>

                  <div className="bg-lime-50 p-6 rounded-[2rem] border border-lime-100 mt-6 shadow-inner">
                    <label className="text-xs font-black text-sapiens-green block mb-2 uppercase tracking-widest">Potencia Solicitada (kW)</label>
                    <div className="relative">
                      <input 
                        type="number" step="0.1" required placeholder="0.5"
                        value={formData.potenciaNecesaria}
                        onChange={(e) => setFormData(f => ({ ...f, potenciaNecesaria: e.target.value }))}
                        className="w-full bg-white border border-lime-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-sapiens-green outline-none text-2xl font-black"
                      />
                      <span className="absolute right-5 top-1/2 -translate-y-1/2 font-bold text-gray-400">kW</span>
                    </div>
                    <p className="text-[10px] text-sapiens-green/60 mt-3 font-bold">RECOMENDADO: Selecciona entre 0.5 y 1.5 kW para empezar.</p>
                  </div>

                  <div className="pt-8">
                    <button 
                      type="submit"
                      className="w-full bg-gray-900 text-white font-black py-5 rounded-2xl hover:bg-black transition-all shadow-2xl shadow-gray-400/20"
                    >
                      CONFIRMAR Y FINALIZAR ALTA
                    </button>
                    <button type="button" onClick={() => setStep('upload')} className="w-full mt-4 text-gray-400 text-[10px] font-bold tracking-widest uppercase hover:text-gray-600">
                      Re-escanear documentos
                    </button>
                  </div>
                </form>
              </div>
            )}

            {step === 'success' && (
              <div className="p-16 text-center animate-in zoom-in-95 duration-700">
                <div className="w-24 h-24 bg-sapiens-lime text-white rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-xl rotate-3">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tighter italic">¡Hecho! 🥂</h2>
                <p className="text-gray-500 mb-10 text-lg">
                  Tu solicitud ha sido registrada con éxito en nuestra base de datos. Pronto recibirás un correo para firmar el contrato definitivo.
                </p>
                <div className="flex flex-col space-y-4">
                  <button 
                    onClick={() => setStep('admin')}
                    className="bg-sapiens-green text-white px-8 py-4 rounded-2xl font-black hover-sapiens-green transition-all shadow-lg shadow-green-900/10 uppercase text-xs tracking-widest"
                  >
                    Ver mi registro en el Panel
                  </button>
                  <button 
                    onClick={() => window.location.reload()}
                    className="text-gray-400 font-bold hover:text-gray-700 text-xs"
                  >
                    NUEVA SOLICITUD
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer Minimal */}
      <footer className="py-10 px-8 bg-white border-t border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-400">
        <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Sapiens Energía S.Coop</span>
        </div>
        <div className="flex space-x-8 text-[10px] font-bold tracking-widest uppercase">
          <button onClick={() => setStep('admin')} className="hover:text-sapiens-green text-sapiens-green underline decoration-lime-300">ADMINISTRACIÓN</button>
          <a href="#" className="hover:text-gray-900">Privacidad</a>
          <a href="#" className="hover:text-gray-900">Cookies</a>
        </div>
        <p className="text-[10px] font-medium">&copy; {new Date().getFullYear()} Innovación para el Clima</p>
      </footer>
    </div>
  );
};

export default App;
