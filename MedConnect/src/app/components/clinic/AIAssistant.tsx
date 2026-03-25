import { useState } from 'react';
import { Sparkles, Check, Edit, Loader } from 'lucide-react';
import { ClinicButton } from './ClinicButton';

interface AIAssistantProps {
  patientName: string;
  onSaveSuggestion?: (suggestion: GeneratedSuggestion) => void;
  onEditSuggestion?: (suggestion: GeneratedSuggestion) => void;
}

interface GeneratedSuggestion {
  queixaPrincipal: string;
  sintomas: string[];
  hipoteseDiagnostica: string;
  condutaSugerida: string[];
}

export function AIAssistant({ patientName, onSaveSuggestion, onEditSuggestion }: AIAssistantProps) {
  const [notes, setNotes] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestion, setSuggestion] = useState<GeneratedSuggestion | null>(null);

  // Mock AI generation - In a real app, this would call an AI API
  const generateSuggestion = async () => {
    if (!notes.trim()) {
      return;
    }

    setIsGenerating(true);
    setSuggestion(null);

    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock generated suggestion based on the notes
    const mockSuggestion: GeneratedSuggestion = {
      queixaPrincipal: 'Dor torácica atípica com irradiação para membro superior esquerdo',
      sintomas: [
        'Dor torácica em aperto há 2 dias',
        'Irradiação para MSE',
        'Dispneia aos esforços moderados',
        'Sudorese fria episódica',
        'Nega náuseas ou vômitos',
      ],
      hipoteseDiagnostica: 'Síndrome coronariana aguda a esclarecer. Diagnóstico diferencial: angina instável, espasmo coronariano, dor musculoesquelética.',
      condutaSugerida: [
        'Solicitado ECG de 12 derivações - sem alterações isquêmicas agudas',
        'Dosagem de troponina seriada (0h, 3h, 6h)',
        'Raio-X de tórax PA e perfil',
        'Mantido em observação na sala de emergência',
        'Administrado AAS 300mg VO',
        'Orientado repouso absoluto',
        'Aguardar resultados para definir conduta definitiva',
        'Reavaliar em 6 horas ou se piora dos sintomas',
      ],
    };

    setIsGenerating(false);
    setSuggestion(mockSuggestion);
  };

  const handleAcceptSuggestion = () => {
    if (suggestion) {
      onSaveSuggestion?.(suggestion);
      // Reset after saving
      setNotes('');
      setSuggestion(null);
    }
  };

  const handleEditSuggestion = () => {
    if (suggestion) {
      onEditSuggestion?.(suggestion);
    }
  };

  return (
    <div className="bg-gradient-to-br from-white to-orange-50 p-6 rounded-lg border-2 border-orange-200" style={{ boxShadow: '0 4px 12px rgba(231, 152, 36, 0.1)' }}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg" style={{ backgroundColor: '#E79824' }}>
          <Sparkles size={20} style={{ color: '#FFFFFF' }} />
        </div>
        <div>
          <h3 className="text-lg font-semibold" style={{ color: '#4E4D4D' }}>
            Assistente de IA para Evolução Clínica
          </h3>
          <p className="text-xs mt-0.5" style={{ color: '#9D9D9D' }}>
            Digite suas anotações e gere uma evolução médica estruturada
          </p>
        </div>
      </div>

      {/* Patient Info Badge */}
      <div className="mb-4 p-3 rounded-lg" style={{ backgroundColor: '#FEF3E7' }}>
        <p className="text-xs font-medium" style={{ color: '#E79824' }}>
          Gerando evolução para: <span className="font-semibold">{patientName}</span>
        </p>
      </div>

      {/* Notes Input */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2" style={{ color: '#4E4D4D' }}>
          Anotações rápidas do médico
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full px-4 py-3 border-2 border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E79824] focus:border-transparent text-sm transition-all"
          rows={4}
          placeholder="Digite suas observações sobre o paciente: sintomas, queixas, achados do exame físico, impressões clínicas...&#10;&#10;Exemplo: 'Paciente com dor torácica há 2 dias, irradiando para braço esquerdo, com sudorese. PA 140/90, FC 88bpm.'"
          style={{ color: '#4E4D4D', resize: 'vertical' }}
          disabled={isGenerating}
        />
        <div className="flex items-center justify-between mt-2">
          <p className="text-xs" style={{ color: '#9D9D9D' }}>
            {notes.length} caracteres
          </p>
          {notes.length > 0 && (
            <button
              onClick={() => setNotes('')}
              className="text-xs hover:underline"
              style={{ color: '#E79824' }}
              disabled={isGenerating}
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {/* Generate Button */}
      <ClinicButton
        variant="primary"
        size="md"
        onClick={generateSuggestion}
        disabled={!notes.trim() || isGenerating}
        icon={isGenerating ? <Loader size={18} className="animate-spin" /> : <Sparkles size={18} />}
        className="w-full"
      >
        {isGenerating ? 'Gerando sugestão...' : 'Gerar sugestão de evolução'}
      </ClinicButton>

      {/* Generated Suggestion Panel */}
      {suggestion && (
        <div className="mt-6 space-y-4 animate-fadeIn">
          <div className="flex items-center gap-2 pb-3 border-b-2 border-orange-200">
            <Sparkles size={18} style={{ color: '#E79824' }} />
            <h4 className="text-sm font-semibold" style={{ color: '#4E4D4D' }}>
              Sugestão de Evolução Gerada
            </h4>
          </div>

          {/* Queixa Principal */}
          <div>
            <h5 className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
              Queixa Principal
            </h5>
            <div className="bg-white p-3 rounded-lg border border-orange-100">
              <p className="text-sm" style={{ color: '#4E4D4D', lineHeight: '1.6' }}>
                {suggestion.queixaPrincipal}
              </p>
            </div>
          </div>

          {/* Sintomas Relatados */}
          <div>
            <h5 className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
              Sintomas Relatados
            </h5>
            <div className="bg-white p-3 rounded-lg border border-orange-100">
              <ul className="space-y-1.5">
                {suggestion.sintomas.map((sintoma, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm" style={{ color: '#4E4D4D' }}>
                    <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#E79824' }} />
                    <span style={{ lineHeight: '1.6' }}>{sintoma}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Hipótese Diagnóstica */}
          <div>
            <h5 className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
              Hipótese Diagnóstica
            </h5>
            <div className="bg-white p-3 rounded-lg border border-orange-100">
              <p className="text-sm" style={{ color: '#4E4D4D', lineHeight: '1.6' }}>
                {suggestion.hipoteseDiagnostica}
              </p>
            </div>
          </div>

          {/* Conduta Sugerida */}
          <div>
            <h5 className="text-xs font-semibold mb-2 uppercase tracking-wide" style={{ color: '#9D9D9D' }}>
              Conduta Sugerida
            </h5>
            <div className="bg-white p-3 rounded-lg border border-orange-100">
              <ul className="space-y-1.5">
                {suggestion.condutaSugerida.map((conduta, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm" style={{ color: '#4E4D4D' }}>
                    <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#E79824' }} />
                    <span style={{ lineHeight: '1.6' }}>{conduta}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t-2 border-orange-200">
            <ClinicButton
              variant="primary"
              size="md"
              onClick={handleAcceptSuggestion}
              icon={<Check size={18} />}
              className="flex-1"
            >
              Aceitar e salvar no prontuário
            </ClinicButton>
            <ClinicButton
              variant="outline"
              size="md"
              onClick={handleEditSuggestion}
              icon={<Edit size={18} />}
              className="flex-1"
            >
              Editar sugestão
            </ClinicButton>
          </div>

          {/* Disclaimer */}
          <div className="p-3 rounded-lg" style={{ backgroundColor: '#FFF7ED' }}>
            <p className="text-xs" style={{ color: '#9D9D9D', lineHeight: '1.5' }}>
              ⚠️ Esta sugestão foi gerada por inteligência artificial e deve ser revisada pelo médico responsável. 
              O profissional de saúde é o único responsável pela decisão clínica final.
            </p>
          </div>
        </div>
      )}

      {/* Helper Tips */}
      {!suggestion && !isGenerating && (
        <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: '#FEF3E7' }}>
          <p className="text-xs font-medium mb-1" style={{ color: '#E79824' }}>
            💡 Dicas para melhores resultados:
          </p>
          <ul className="text-xs space-y-1" style={{ color: '#9D9D9D' }}>
            <li>• Inclua sintomas principais e duração</li>
            <li>• Mencione sinais vitais se disponíveis</li>
            <li>• Descreva achados relevantes do exame físico</li>
            <li>• Adicione histórico prévio se relevante</li>
          </ul>
        </div>
      )}
    </div>
  );
}
