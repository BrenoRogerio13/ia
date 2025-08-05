import { execSync } from 'child_process';
import OpenAI from 'openai';
import dotenv from 'dotenv';

// Carrega as variáveis de ambiente
dotenv.config();

// Inicializa o cliente OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
console.log('IA revisa isso agora com sucesso!')

/**
 * Captura o diff do git para a branch atual
 * @returns {string} O diff do git
 */
function getGitDiff() {
  try {
    // Tenta obter o diff entre a branch atual e a main
    const diff = execSync('git diff main...HEAD', { encoding: 'utf8' });
    return diff;
  } catch (error) {
    try {
      // Se não conseguir comparar com main, pega o último commit
      const diff = execSync('git diff HEAD~1', { encoding: 'utf8' });
      return diff;
    } catch (fallbackError) {
      // Se ainda não conseguir, pega todas as mudanças não commitadas
      const diff = execSync('git diff', { encoding: 'utf8' });
      return diff;
    }
  }
}

/**
 * Analisa o código usando a API da OpenAI
 * @param {string} diff - O diff do git
 * @returns {Promise<string>} O feedback da IA
 */
async function analyzeCodeWithAI(diff) {
  if (!diff || diff.trim() === '') {
    return '📝 Nenhuma mudança detectada no código.';
  }

  const prompt = `
Você é um revisor de código experiente. Analise as seguintes mudanças de código e forneça feedback construtivo.

Considere:
- Qualidade do código
- Boas práticas
- Possíveis bugs ou problemas
- Sugestões de melhoria
- Segurança
- Performance

Responda em português brasileiro de forma clara e objetiva.

Mudanças no código:
\`\`\`
${diff}
\`\`\`

Forneça seu feedback:
`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'Você é um revisor de código experiente e útil. Forneça feedback construtivo e detalhado.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 2000,
      temperature: 0.3,
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('❌ Erro ao comunicar com a OpenAI:', error.message);
    throw new Error('Falha na comunicação com a API da OpenAI');
  }
}

/**
 * Função principal de revisão de código
 */
export async function reviewCode() {
  console.log('🔍 Iniciando análise de código com IA...\n');

  try {
    // Verifica se a chave da API está configurada
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY não encontrada. Configure a variável de ambiente.');
    }

    // Obtém o diff do git
    console.log('📋 Capturando mudanças do código...');
    const diff = getGitDiff();
    
    if (!diff || diff.trim() === '') {
      console.log('✅ Nenhuma mudança detectada no código.');
      return;
    }

    console.log(`📊 Encontradas mudanças em ${diff.split('\n').length} linhas`);
    console.log('🤖 Enviando para análise da IA...\n');

    // Analisa o código com a IA
    const feedback = await analyzeCodeWithAI(diff);

    // Exibe o resultado
    console.log('🎯 FEEDBACK DA IA:');
    console.log('=' .repeat(50));
    console.log(feedback);
    console.log('=' .repeat(50));

  } catch (error) {
    console.error('❌ Erro durante a análise:', error.message);
    process.exit(1);
  }
}

// Executa a função se o arquivo for chamado diretamente
if (import.meta.url === `file://${process.argv[1]}`) {
  reviewCode();
} 