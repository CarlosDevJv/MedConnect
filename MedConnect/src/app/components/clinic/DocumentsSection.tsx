import { useState } from 'react';
import { Upload, FileText } from 'lucide-react';
import { ClinicButton } from './ClinicButton';
import { ClinicModal } from './ClinicModal';
import { ClinicInput } from './ClinicInput';
import { ClinicSelect } from './ClinicSelect';
import { FileUploadCard } from './FileUploadCard';
import { DocumentFilterBar } from './DocumentFilterBar';
import { DocumentList } from './DocumentList';

interface Document {
  id: string;
  nome: string;
  tipo: 'exame' | 'laudo' | 'documento' | 'receita' | 'atestado';
  dataUpload: string;
  profissional: string;
  tamanho: string;
  formato: string;
}

// Mock documents data
const mockDocuments: Document[] = [
  {
    id: '1',
    nome: 'Hemograma Completo',
    tipo: 'exame',
    dataUpload: '10/03/2026',
    profissional: 'Dr. João Silva',
    tamanho: '2.3 MB',
    formato: 'PDF',
  },
  {
    id: '2',
    nome: 'Laudo Ecocardiograma',
    tipo: 'laudo',
    dataUpload: '16/02/2026',
    profissional: 'Dr. Carlos Rodrigues',
    tamanho: '1.8 MB',
    formato: 'PDF',
  },
  {
    id: '3',
    nome: 'Receita Medicação Contínua',
    tipo: 'receita',
    dataUpload: '10/03/2026',
    profissional: 'Dr. João Silva',
    tamanho: '850 KB',
    formato: 'PDF',
  },
  {
    id: '4',
    nome: 'Raio-X Tórax PA e Perfil',
    tipo: 'exame',
    dataUpload: '23/01/2026',
    profissional: 'Dra. Fernanda Lima',
    tamanho: '4.5 MB',
    formato: 'JPG',
  },
  {
    id: '5',
    nome: 'Atestado Médico - 3 dias',
    tipo: 'atestado',
    dataUpload: '10/03/2026',
    profissional: 'Dr. João Silva',
    tamanho: '650 KB',
    formato: 'PDF',
  },
  {
    id: '6',
    nome: 'Exame de Glicemia',
    tipo: 'exame',
    dataUpload: '05/03/2026',
    profissional: 'Dr. João Silva',
    tamanho: '1.2 MB',
    formato: 'PDF',
  },
  {
    id: '7',
    nome: 'Laudo Holter 24 horas',
    tipo: 'laudo',
    dataUpload: '20/02/2026',
    profissional: 'Dra. Ana Paula Costa',
    tamanho: '3.1 MB',
    formato: 'PDF',
  },
];

interface DocumentsSectionProps {
  patientName: string;
}

export function DocumentsSection({ patientName }: DocumentsSectionProps) {
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [documents, setDocuments] = useState<Document[]>(mockDocuments);
  const [filteredDocuments, setFilteredDocuments] = useState<Document[]>(mockDocuments);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Form state
  const [documentName, setDocumentName] = useState('');
  const [documentType, setDocumentType] = useState('');
  const [documentNotes, setDocumentNotes] = useState('');

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    if (!documentName) {
      setDocumentName(file.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleUpload = () => {
    if (!documentName || !documentType || !selectedFile) {
      alert('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    // Mock upload - in real app, this would upload to server
    const newDocument: Document = {
      id: Date.now().toString(),
      nome: documentName,
      tipo: documentType as Document['tipo'],
      dataUpload: new Date().toLocaleDateString('pt-BR'),
      profissional: 'Dr. João Silva', // Current user
      tamanho: (selectedFile.size / (1024 * 1024)).toFixed(1) + ' MB',
      formato: selectedFile.name.split('.').pop()?.toUpperCase() || 'PDF',
    };

    setDocuments([newDocument, ...documents]);
    setFilteredDocuments([newDocument, ...filteredDocuments]);
    
    // Reset form
    setDocumentName('');
    setDocumentType('');
    setDocumentNotes('');
    setSelectedFile(null);
    setIsUploadModalOpen(false);

    alert('Documento enviado com sucesso!');
  };

  const handleView = (doc: Document) => {
    console.log('Viewing document:', doc);
    alert(`Visualizando: ${doc.nome}`);
  };

  const handleDownload = (doc: Document) => {
    console.log('Downloading document:', doc);
    alert(`Download iniciado: ${doc.nome}`);
  };

  const handleDelete = (doc: Document) => {
    setSelectedDocument(doc);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (selectedDocument) {
      setDocuments(documents.filter(d => d.id !== selectedDocument.id));
      setFilteredDocuments(filteredDocuments.filter(d => d.id !== selectedDocument.id));
      setIsDeleteModalOpen(false);
      setSelectedDocument(null);
      alert('Documento excluído com sucesso!');
    }
  };

  const handleSearch = (query: string) => {
    const filtered = documents.filter(doc =>
      doc.nome.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredDocuments(filtered);
  };

  const handleFilterType = (type: string) => {
    if (!type) {
      setFilteredDocuments(documents);
    } else {
      setFilteredDocuments(documents.filter(doc => doc.tipo === type));
    }
  };

  return (
    <div className="space-y-4">
      {/* Header with Upload Button */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
            Exames e Documentos
          </h3>
          <p className="text-sm mt-1" style={{ color: '#9D9D9D' }}>
            {filteredDocuments.length} documento(s) encontrado(s)
          </p>
        </div>
        <ClinicButton
          variant="primary"
          size="md"
          icon={<Upload size={18} />}
          onClick={() => setIsUploadModalOpen(true)}
        >
          Enviar exame ou documento
        </ClinicButton>
      </div>

      {/* Filters */}
      <DocumentFilterBar
        onSearch={handleSearch}
        onFilterType={handleFilterType}
      />

      {/* Documents List */}
      <DocumentList
        documents={filteredDocuments}
        onView={handleView}
        onDownload={handleDownload}
        onDelete={handleDelete}
      />

      {/* Upload Modal */}
      <ClinicModal
        isOpen={isUploadModalOpen}
        onClose={() => {
          setIsUploadModalOpen(false);
          setDocumentName('');
          setDocumentType('');
          setDocumentNotes('');
          setSelectedFile(null);
        }}
        title="Enviar Exame ou Documento"
        size="lg"
        footer={
          <>
            <ClinicButton
              variant="secondary"
              onClick={() => {
                setIsUploadModalOpen(false);
                setDocumentName('');
                setDocumentType('');
                setDocumentNotes('');
                setSelectedFile(null);
              }}
            >
              Cancelar
            </ClinicButton>
            <ClinicButton variant="primary" onClick={handleUpload}>
              Salvar
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          {/* Patient Info */}
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#FEF3E7' }}>
            <p className="text-xs font-medium mb-1" style={{ color: '#9D9D9D' }}>
              Enviando documento para
            </p>
            <p className="text-sm font-semibold" style={{ color: '#E79824' }}>
              {patientName}
            </p>
          </div>

          {/* Document Name */}
          <ClinicInput
            label="Nome do exame ou documento *"
            placeholder="Ex: Hemograma Completo, Raio-X de Tórax"
            value={documentName}
            onChange={(e) => setDocumentName(e.target.value)}
          />

          {/* Document Type */}
          <ClinicSelect
            label="Tipo de documento *"
            options={[
              { value: '', label: 'Selecione o tipo...' },
              { value: 'exame', label: 'Exame' },
              { value: 'laudo', label: 'Laudo' },
              { value: 'documento', label: 'Documento' },
              { value: 'receita', label: 'Receita' },
              { value: 'atestado', label: 'Atestado' },
            ]}
            value={documentType}
            onChange={(e) => setDocumentType(e.target.value)}
          />

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Arquivo *
            </label>
            <FileUploadCard onFileSelect={handleFileSelect} />
          </div>

          {/* Optional Notes */}
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
              Observações (opcional)
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] text-sm"
              rows={3}
              placeholder="Adicione observações sobre este documento..."
              style={{ color: '#4E4D4D' }}
              value={documentNotes}
              onChange={(e) => setDocumentNotes(e.target.value)}
            />
          </div>

          {/* Info Note */}
          <div className="p-3 rounded-lg" style={{ backgroundColor: '#F0F9FF' }}>
            <p className="text-xs" style={{ color: '#3B82F6', lineHeight: '1.5' }}>
              ℹ️ Os documentos enviados ficarão permanentemente vinculados ao prontuário do paciente.
            </p>
          </div>
        </div>
      </ClinicModal>

      {/* Delete Confirmation Modal */}
      <ClinicModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedDocument(null);
        }}
        title="Confirmar Exclusão"
        size="sm"
        footer={
          <>
            <ClinicButton
              variant="secondary"
              onClick={() => {
                setIsDeleteModalOpen(false);
                setSelectedDocument(null);
              }}
            >
              Cancelar
            </ClinicButton>
            <ClinicButton
              variant="primary"
              onClick={confirmDelete}
              style={{ backgroundColor: '#EF4444' }}
            >
              Excluir
            </ClinicButton>
          </>
        }
      >
        <div className="space-y-4">
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#FEE2E2' }}>
            <div className="flex items-start gap-3">
              <FileText size={24} style={{ color: '#EF4444' }} />
              <div>
                <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
                  {selectedDocument?.nome}
                </p>
                <p className="text-xs" style={{ color: '#9D9D9D' }}>
                  Tipo: {selectedDocument?.tipo} • {selectedDocument?.dataUpload}
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm" style={{ color: '#4E4D4D', lineHeight: '1.6' }}>
            Tem certeza que deseja excluir este documento? Esta ação não poderá ser desfeita.
          </p>
        </div>
      </ClinicModal>
    </div>
  );
}
