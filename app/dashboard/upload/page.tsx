'use client';

import { useState, useCallback } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, X, Loader2, HardDrive, ShoppingCart } from 'lucide-react';
import { parseSalesCsv, parseStockCsv } from '@/lib/csv-parser';

interface FileUploaderProps {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  file: File | null;
  onFileSelect: (file: File | null) => void;
}

function FileDropzone({ id, title, description, icon: Icon, file, onFileSelect }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0]);
    }
  }, [onFileSelect]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="border-b border-gray-100 px-6 py-4 bg-gray-50/50">
        <div className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-blue-600" />
          <h3 className="text-base font-semibold leading-6 text-gray-900">{title}</h3>
        </div>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-center">
        {!file ? (
          <label
            htmlFor={id}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 py-10 transition-colors cursor-pointer ${
              isDragging 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:bg-gray-50 hover:border-gray-400'
            }`}
          >
            <UploadCloud className={`h-10 w-10 mb-3 ${isDragging ? 'text-blue-500' : 'text-gray-400'}`} />
            <p className="mb-1 text-sm font-medium text-gray-900">
              <span className="text-blue-600">Clique para enviar</span> ou arraste e solte
            </p>
            <p className="text-xs text-gray-500">Apenas arquivos .csv (Max. 10MB)</p>
            <input 
              id={id} 
              type="file" 
              accept=".csv, text/csv" 
              className="sr-only" 
              onChange={handleChange}
            />
          </label>
        ) : (
          <div className="relative flex items-center justify-between rounded-lg border border-green-200 bg-green-50 px-4 py-4">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100">
                <FileText className="h-5 w-5 text-green-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-gray-900">{file.name}</p>
                <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <button
              onClick={() => onFileSelect(null)}
              className="ml-4 flex shrink-0 items-center justify-center rounded-full p-1.5 text-gray-500 hover:bg-green-100 hover:text-red-600 transition-colors"
              title="Remover arquivo"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function UploadPage() {
  const [salesFile, setSalesFile] = useState<File | null>(null);
  const [stockFile, setStockFile] = useState<File | null>(null);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorsList, setErrorsList] = useState<string[]>([]);
  const [success, setSuccess] = useState<string | null>(null);

  const validateFile = (file: File) => {
    if (!file.name.endsWith('.csv') && file.type !== 'text/csv') {
      return false;
    }
    return true;
  };

  const handleSalesSelect = (file: File | null) => {
    if (file && !validateFile(file)) {
      setError('O arquivo de vendas deve estar no formato .CSV.');
      return;
    }
    setError(null);
    setErrorsList([]);
    setSuccess(null);
    setSalesFile(file);
  };

  const handleStockSelect = (file: File | null) => {
    if (file && !validateFile(file)) {
      setError('O arquivo de estoque deve estar no formato .CSV.');
      return;
    }
    setError(null);
    setErrorsList([]);
    setSuccess(null);
    setStockFile(file);
  };

  const handleProcess = async () => {
    if (!salesFile && !stockFile) {
      setError('Selecione pelo menos um arquivo .CSV para processar.');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setErrorsList([]);
    setSuccess(null);

    try {
      const issues: string[] = [];
      let salesProcessed = 0;
      let stockProcessed = 0;

      // Chama os parsers baseados na seleção do usuário
      if (salesFile) {
        const res = await parseSalesCsv(salesFile);
        if (!res.success) {
          issues.push(...res.errors.map(e => `[Vendas] ${e}`));
        } else {
          salesProcessed = res.data.length;
          // TODO: Enviar res.data para backend/API
        }
      }

      if (stockFile) {
        const res = await parseStockCsv(stockFile);
        if (!res.success) {
          issues.push(...res.errors.map(e => `[Estoque] ${e}`));
        } else {
          stockProcessed = res.data.length;
          // TODO: Enviar res.data para backend/API
        }
      }

      // Validação do processamento total
      if (issues.length > 0) {
        setError(`Atenção: Identificamos que o carregamento falhou na importação devido a ${issues.length} inconsistência(s) nas planilhas:`);
        setErrorsList(issues.slice(0, 8)); // Exibe um máximo de 8 erros p/ não quebrar a UI
      } else {
        const successMsgs = [];
        if (salesProcessed > 0) successMsgs.push(`${salesProcessed} vendas sincronizadas`);
        if (stockProcessed > 0) successMsgs.push(`${stockProcessed} posições de estoque atualizadas`);
        
        setSuccess(`Sucesso! ${successMsgs.join(' e ')}.`);
        setSalesFile(null);
        setStockFile(null);
      }
    } catch (err) {
      setError('Houve um erro no processamento do arquivo. Verifique se o CSV está formatado corretamente.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out pb-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Importação de Dados
        </h1>
        <p className="mt-1 text-sm text-gray-500 max-w-2xl">
          Faça o upload das planilhas em formato CSV para atualizar as métricas de vendas e posição de estoque. Você pode enviar ambas as planilhas juntas ou apenas uma.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-8">
        <FileDropzone
          id="sales-upload"
          title="Relatório de Vendas"
          description="Contém os SKUs, datas e volumes de vendas."
          icon={ShoppingCart}
          file={salesFile}
          onFileSelect={handleSalesSelect}
        />
        
        <FileDropzone
          id="stock-upload"
          title="Posição de Estoque"
          description="Contém os SKUs, depósitos e quantidades atuais."
          icon={HardDrive}
          file={stockFile}
          onFileSelect={handleStockSelect}
        />
      </div>

      {/* Seção de Feedback & Ações */}
      <div className="flex flex-col items-center justify-between gap-6 rounded-xl border border-gray-100 bg-white p-6 shadow-sm md:flex-row">
        <div className="flex-1 w-full flex items-center">
          {error && (
            <div className="flex w-full flex-col gap-3 rounded-lg bg-red-50 p-4 text-sm text-red-800">
              <div className="flex items-center gap-3">
                <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
                <p className="font-semibold">{error}</p>
              </div>
              {errorsList.length > 0 && (
                <ul className="list-disc pl-9 text-xs text-red-700 space-y-1">
                  {errorsList.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                  {errorsList.length === 8 && (
                    <li className="font-medium mt-2">...e possivelmente mais erros. Corrija-os no arquivo original e tente novamente.</li>
                  )}
                </ul>
              )}
            </div>
          )}
          {success && (
            <div className="flex w-full items-center gap-3 rounded-lg bg-green-50 p-4 text-sm text-green-800">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" />
              <p>{success}</p>
            </div>
          )}
          {!error && !success && (
            <p className="text-sm text-gray-500">
              {salesFile || stockFile 
                ? 'Pronto para iniciar a sincronização no banco de dados.' 
                : 'Aguardando seleção de arquivos...'}
            </p>
          )}
        </div>

        <div className="w-full shrink-0 md:w-auto">
          <button
            onClick={handleProcess}
            disabled={(!salesFile && !stockFile) || isProcessing}
            className="group relative flex w-full justify-center items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed md:w-auto"
          >
            {isProcessing ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processando Lote...
              </>
            ) : (
              <>Processar Dados</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
