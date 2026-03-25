import { useState, useRef, DragEvent } from 'react';
import { Upload, File, X, CheckCircle } from 'lucide-react';

interface FileUploadCardProps {
  onFileSelect?: (file: File) => void;
  acceptedFormats?: string;
  maxSize?: number; // in MB
}

export function FileUploadCard({ 
  onFileSelect, 
  acceptedFormats = '.pdf,.jpg,.jpeg,.png,.doc,.docx',
  maxSize = 10 
}: FileUploadCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const validateFile = (file: File): boolean => {
    // Check file size
    const fileSizeInMB = file.size / (1024 * 1024);
    if (fileSizeInMB > maxSize) {
      setError(`Arquivo muito grande. Tamanho máximo: ${maxSize}MB`);
      return false;
    }

    // Check file type
    const extension = '.' + file.name.split('.').pop()?.toLowerCase();
    const acceptedTypes = acceptedFormats.split(',').map(f => f.trim());
    if (!acceptedTypes.includes(extension)) {
      setError('Formato de arquivo não suportado');
      return false;
    }

    setError('');
    return true;
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (validateFile(file)) {
        setSelectedFile(file);
        onFileSelect?.(file);
      }
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (validateFile(file)) {
        setSelectedFile(file);
        onFileSelect?.(file);
      }
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept={acceptedFormats}
        onChange={handleFileInputChange}
      />

      {!selectedFile ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-[#E79824] bg-[#FEF3E7]'
              : 'border-gray-300 hover:border-[#E79824] hover:bg-gray-50'
          }`}
        >
          <div className="flex flex-col items-center gap-3">
            <div
              className="p-4 rounded-full"
              style={{ backgroundColor: isDragging ? '#E79824' : '#F5F5F5' }}
            >
              <Upload
                size={32}
                style={{ color: isDragging ? '#FFFFFF' : '#9D9D9D' }}
              />
            </div>
            <div>
              <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
                {isDragging ? 'Solte o arquivo aqui' : 'Arraste e solte o arquivo aqui'}
              </p>
              <p className="text-xs" style={{ color: '#9D9D9D' }}>
                ou clique para selecionar
              </p>
            </div>
            <div className="text-xs" style={{ color: '#9D9D9D' }}>
              <p>Formatos aceitos: PDF, JPG, PNG, DOC, DOCX</p>
              <p>Tamanho máximo: {maxSize}MB</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="border-2 border-green-200 rounded-lg p-4 bg-green-50">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-white">
              <File size={24} style={{ color: '#E79824' }} />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
                    {selectedFile.name}
                  </p>
                  <p className="text-xs" style={{ color: '#9D9D9D' }}>
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveFile();
                  }}
                  className="p-1 hover:bg-white rounded-lg transition-colors"
                >
                  <X size={18} style={{ color: '#9D9D9D' }} />
                </button>
              </div>
            </div>
            <CheckCircle size={24} style={{ color: '#10B981' }} />
          </div>
        </div>
      )}

      {error && (
        <div className="mt-2 p-3 rounded-lg bg-red-50">
          <p className="text-xs font-medium" style={{ color: '#EF4444' }}>
            {error}
          </p>
        </div>
      )}
    </div>
  );
}
