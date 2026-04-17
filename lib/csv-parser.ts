import Papa from 'papaparse';

export interface SaleRecord {
  produto: string;
  sku: string;
  categoria: string;
  quantidade_vendida: number;
  valor_venda: number;
  custo: number;
  data: string; // ISO format or date string
}

export interface StockRecord {
  sku: string;
  estoque_atual: number;
}

export interface ParseResult<T> {
  success: boolean;
  data: T[];
  errors: string[];
}

/**
 * Converte strings numéricas em vários formatos para Number (PT-BR ou EN).
 */
export function parseNumber(value: any): number {
  if (typeof value === 'number') return value;
  if (!value) return 0;
  
  const str = String(value).trim();
  
  // Se contiver tanto ponto quanto vírgula (ex: 1.234,56 ou 1,234.56)
  if (str.includes(',') && str.includes('.')) {
    const lastComma = str.lastIndexOf(',');
    const lastDot = str.lastIndexOf('.');
    
    if (lastComma > lastDot) {
      // Formato Brasileiro: 1.234,56
      return parseFloat(str.replace(/\./g, '').replace(',', '.'));
    } else {
      // Formato Internacional: 1,234.56
      return parseFloat(str.replace(/,/g, ''));
    }
  } else if (str.includes(',')) {
    // Formato Brasileiro com apenas vírgula decimal (ex: 1234,56)
    return parseFloat(str.replace(',', '.'));
  }
  
  // Sem formatação complexa: 1234.56
  return parseFloat(str);
}

/**
 * Normaliza o nome das colunas (trim, lowercase, remove acentos, transforma espaços em underscores).
 */
function normalizeHeader(header: string): string {
  return header
    .trim()
    .toLowerCase()
    .normalize('NFD')                     // Remove acentos
    .replace(/[\u0300-\u036f]/g, '')      // Limpa os diacríticos
    .replace(/[^\w\s]/gi, '')             // Remove caracteres especiais
    .replace(/\s+/g, '_');                // Substitui espaços por underline
}

/**
 * Lê e estrutura um arquivo CSV de Vendas aplicando normalizações e validações.
 */
export function parseSalesCsv(file: File): Promise<ParseResult<SaleRecord>> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: normalizeHeader,
      complete: (results) => {
        const data: SaleRecord[] = [];
        const errors: string[] = [];

        results.data.forEach((row: any, index: number) => {
          const rowNum = index + 2; // +1 porque index começa em 0, +1 pelo cabeçalho
          try {
            if (!row.sku) throw new Error(`SKU ausente na linha ${rowNum}`);
            if (!row.produto) throw new Error(`Produto ausente na linha ${rowNum}`);

            // Normaliza aliases comuns para colunas
            const quantidadeRaw = row.quantidade_vendida || row.quantidade || row.qtd || row.qty;
            const quantidade = parseNumber(quantidadeRaw);
            if (isNaN(quantidade) || quantidade < 0) {
              throw new Error(`Quantidade de vendas inválida na linha ${rowNum}`);
            }

            const valorRaw = row.valor_venda || row.valor || row.preco || row.price;
            const valor_venda = parseNumber(valorRaw);
            if (isNaN(valor_venda) || valor_venda < 0) {
              throw new Error(`Valor de venda inválido na linha ${rowNum}`);
            }

            // Opcionais
            const custoRaw = row.custo || row.cost || '0';
            const custo = parseNumber(custoRaw);

            data.push({
              produto: String(row.produto).trim(),
              sku: String(row.sku).trim(),
              categoria: row.categoria ? String(row.categoria).trim() : 'Sem Categoria',
              quantidade_vendida: quantidade,
              valor_venda,
              custo,
              data: row.data ? String(row.data).trim() : new Date().toISOString().split('T')[0],
            });
          } catch (err: any) {
            errors.push(err.message);
          }
        });

        resolve({
          success: errors.length === 0,
          data: errors.length === 0 ? data : [],
          errors
        });
      },
      error: (error) => {
        resolve({ success: false, data: [], errors: [error.message] });
      }
    });
  });
}

/**
 * Lê e estrutura um arquivo CSV de Estoque aplicando normalizações e validações.
 */
export function parseStockCsv(file: File): Promise<ParseResult<StockRecord>> {
  return new Promise((resolve) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: normalizeHeader,
      complete: (results) => {
        const data: StockRecord[] = [];
        const errors: string[] = [];

        results.data.forEach((row: any, index: number) => {
          const rowNum = index + 2;
          try {
            if (!row.sku) throw new Error(`SKU ausente na linha ${rowNum}`);

            const estoqueRaw = row.estoque_atual || row.estoque || row.quantidade || row.qty;
            const estoque_atual = parseNumber(estoqueRaw);
            
            if (isNaN(estoque_atual) || estoque_atual < 0) {
              throw new Error(`Quantidade em estoque inválida na linha ${rowNum}`);
            }

            data.push({
              sku: String(row.sku).trim(),
              estoque_atual
            });
          } catch (err: any) {
            errors.push(err.message);
          }
        });

        resolve({
          success: errors.length === 0,
          data: errors.length === 0 ? data : [],
          errors
        });
      },
      error: (error) => {
        resolve({ success: false, data: [], errors: [error.message] });
      }
    });
  });
}
