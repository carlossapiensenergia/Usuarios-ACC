
import React from 'react';
import { Registration } from '../types';

interface AdminDashboardProps {
  registrations: Registration[];
  onBack: () => void;
  onClear: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ registrations, onBack, onClear }) => {
  
  const exportToCSV = () => {
    if (registrations.length === 0) return;

    const headers = ["Fecha", "Nombre", "Apellidos", "DNI", "CUPS", "Dirección", "IBAN", "Potencia (kW)"];
    const rows = registrations.map(reg => [
      new Date(reg.fecha).toLocaleString(),
      reg.nombre,
      reg.apellidos,
      reg.dni,
      reg.cups,
      reg.direccion,
      reg.iban,
      reg.potenciaNecesaria
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Sapiens_Energia_Registros_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 md:p-10 w-full max-w-6xl bg-white rounded-2xl shadow-xl border border-gray-100 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Panel de Gestión de Altas</h2>
          <p className="text-sm text-gray-500">Base de datos de socios de autoconsumo colectivo</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <button 
            onClick={exportToCSV}
            disabled={registrations.length === 0}
            className="px-4 py-2 bg-gray-900 text-white text-sm font-semibold rounded-lg hover:bg-gray-800 transition-colors flex items-center disabled:opacity-50"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Exportar CSV
          </button>
          <button 
            onClick={onClear}
            className="px-4 py-2 border border-red-200 text-red-600 text-sm font-semibold rounded-lg hover:bg-red-50 transition-colors"
          >
            Vaciar Base
          </button>
          <button 
            onClick={onBack}
            className="px-4 py-2 bg-sapiens-green text-white text-sm font-semibold rounded-lg hover-sapiens-green transition-colors"
          >
            Volver al Inicio
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        {registrations.length === 0 ? (
          <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-xl bg-gray-50">
            <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <p className="text-gray-400 font-medium">Aún no se han recibido solicitudes de adhesión.</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-gray-100">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  <th className="px-6 py-4 border-b">Fecha</th>
                  <th className="px-6 py-4 border-b">Titular / IBAN</th>
                  <th className="px-6 py-4 border-b">Identificación</th>
                  <th className="px-6 py-4 border-b">Suministro (CUPS)</th>
                  <th className="px-6 py-4 border-b">Potencia</th>
                  <th className="px-6 py-4 border-b text-right">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {registrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-lime-50/30 transition-colors group">
                    <td className="px-6 py-4 text-xs text-gray-400">
                      {new Date(reg.fecha).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-gray-900 group-hover:text-sapiens-green transition-colors">{reg.nombre} {reg.apellidos}</div>
                      <div className="text-[10px] text-gray-400 font-mono mt-1">{reg.iban}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-700">{reg.dni}</div>
                      <div className="text-[10px] text-gray-400">{reg.direccion}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded inline-block font-mono border border-gray-200">
                        {reg.cups}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-black text-gray-900">
                        {reg.potenciaNecesaria} <span className="text-xs font-normal text-gray-400 tracking-tight">kW</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase">
                        Pendiente Revisión
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
