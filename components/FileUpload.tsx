
import React, { useRef } from 'react';

interface FileUploadProps {
  label: string;
  id: string;
  onFileSelect: (base64: string) => void;
  preview: string | null;
}

const FileUpload: React.FC<FileUploadProps> = ({ label, id, onFileSelect, preview }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onFileSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <div 
        onClick={() => inputRef.current?.click()}
        className={`relative cursor-pointer border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center transition-all min-h-[160px]
          ${preview ? 'border-sapiens-lime bg-lime-50' : 'border-gray-300 hover:border-sapiens-green bg-white'}`}
      >
        {preview ? (
          <div className="w-full h-full flex flex-col items-center">
            <img src={preview} alt="Vista previa" className="max-h-32 rounded object-contain mb-2" />
            <span className="text-xs text-sapiens-green font-medium">Documento cargado correctamente</span>
          </div>
        ) : (
          <div className="flex flex-col items-center text-center space-y-2">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-sm text-gray-500 font-medium">Haz clic para subir o tomar foto</p>
            <p className="text-xs text-gray-400">Formatos: JPG, PNG, PDF</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          id={id}
          className="hidden"
          accept="image/*,application/pdf"
          onChange={handleFileChange}
          capture="environment"
        />
      </div>
    </div>
  );
};

export default FileUpload;
