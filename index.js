import dotenv from 'dotenv';
import { reviewCode } from './review.js';

// Carrega as variáveis de ambiente
dotenv.config();

console.log('🚀 AI Code Review - Projeto iniciado!');
console.log('Para executar a análise de código, use: npm run review');
console.log('Ou execute diretamente: node review.js');

// Função principal
async function main() {
  try {
    console.log('📋 Verificando configuração...');
    
    if (!process.env.OPENAI_API_KEY) {
      console.log('⚠️  OPENAI_API_KEY não encontrada nas variáveis de ambiente');
      console.log('   Certifique-se de criar um arquivo .env com sua chave da OpenAI');
      return;
    }
    
    console.log('✅ Configuração OK!');
    console.log('💡 Dica: Para testar localmente, execute: npm run review');
    
  } catch (error) {
    console.error('❌ Erro ao inicializar:', error.message);
  }
}

main(); 