import { FileText, Download, Eye, Trash2, File, ClipboardList, Pill, FileCheck } from 'lucide-react';
import { ClinicButton } from './ClinicButton';

interface Document {
  id: string;
  nome: string;
  tipo: 'exame' | 'laudo' | 'documento' | 'receita' | 'atestado';
  dataUpload: string;
  profissional: string;
  tamanho: string;
  formato: string;
}

interface DocumentListProps {
  documents: Document[];
  onView?: (doc: Document) => void;
  onDownload?: (doc: Document) => void;
  onDelete?: (doc: Document) => void;
}

const getDocumentIcon = (tipo: Document['tipo']) => {
  switch (tipo) {
    case 'exame':
      return FileText;
    case 'laudo':
      return ClipboardList;
    case 'receita':
      return Pill;
    case 'atestado':
      return FileCheck;
    default:
      return File;
  }
};

const getDocumentTypeLabel = (tipo: Document['tipo']) => {
  const labels = {
    exame: 'Exame',
    laudo: 'Laudo',
    documento: 'Documento',
    receita: 'Receita',
    atestado: 'Atestado',
  };
  return labels[tipo];
};

const getDocumentTypeColor = (tipo: Document['tipo']) => {
  const colors = {
    exame: { bg: '#EFF6FF', text: '#3B82F6' },
    laudo: { bg: '#F0FDF4', text: '#10B981' },
    documento: { bg: '#F5F5F5', text: '#6B7280' },
    receita: { bg: '#FEF3E7', text: '#E79824' },
    atestado: { bg: '#FDF4FF', text: '#A855F7' },
  };
  return colors[tipo];
};

export function DocumentList({ documents, onView, onDownload, onDelete }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <div className="bg-white p-12 rounded-lg border border-gray-100 text-center">
        <File size={48} className="mx-auto mb-3" style={{ color: '#E5E5E5' }} />
        <p className="text-sm font-medium mb-1" style={{ color: '#4E4D4D' }}>
          Nenhum documento encontrado
        </p>
        <p className="text-xs" style={{ color: '#9D9D9D' }}>
          Faça upload do primeiro exame ou documento do paciente
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {documents.map((doc) => {
        const Icon = getDocumentIcon(doc.tipo);
        const colors = getDocumentTypeColor(doc.tipo);

        return (
          <div
            key={doc.id}
            className="bg-white p-4 rounded-lg border border-gray-100 hover:border-[#E79824] transition-all group"
          >
            <div className="flex items-center gap-4">
              {/* Icon */}
              <div
                className="p-3 rounded-lg flex-shrink-0"
                style={{ backgroundColor: colors.bg }}
              >
                <Icon size={24} style={{ color: colors.text }} />
              </div>

              {/* Document Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold mb-1 truncate" style={{ color: '#4E4D4D' }}>
                      {doc.nome}
                    </h4>
                    <div className="flex items-center gap-3 text-xs" style={{ color: '#9D9D9D' }}>
                      <span className="flex items-center gap-1">
                        <span
                          className="px-2 py-0.5 rounded text-xs font-medium"
                          style={{ backgroundColor: colors.bg, color: colors.text }}
                        >
                          {getDocumentTypeLabel(doc.tipo)}
                        </span>
                      </span>
                      <span>•</span>
                      <span>{doc.dataUpload}</span>
                      <span>•</span>
                      <span>{doc.profissional}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs" style={{ color: '#9D9D9D' }}>
                  <span>{doc.formato}</span>
                  <span>•</span>
                  <span>{doc.tamanho}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => onView?.(doc)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Visualizar"
                >
                  <Eye size={18} style={{ color: '#4E4D4D' }} />
                </button>
                <button
                  onClick={() => onDownload?.(doc)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Baixar"
                >
                  <Download size={18} style={{ color: '#4E4D4D' }} />
                </button>
                <button
                  onClick={() => onDelete?.(doc)}
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                  title="Excluir"
                >
                  <Trash2 size={18} style={{ color: '#EF4444' }} />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
