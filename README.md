# 🤖 AI Code Review

Sistema automatizado de análise de código usando IA (OpenAI GPT-3.5-turbo) via GitHub Actions.

## 🚀 Funcionalidades

- **Análise Automática**: Executa análise de código automaticamente em Pull Requests
- **Feedback Inteligente**: Usa GPT-3.5-turbo para fornecer feedback construtivo
- **Integração GitHub**: Comentários automáticos nos PRs com o feedback da IA
- **Execução Local**: Possibilidade de testar localmente antes de fazer push

## 📋 Pré-requisitos

- Node.js 18+ 
- Conta na OpenAI com API key
- Repositório GitHub

## 🛠️ Instalação

1. **Clone o repositório**:
```bash
git clone <seu-repositorio>
cd ai-code-review
```

2. **Instale as dependências**:
```bash
npm install
```

3. **Configure as variáveis de ambiente**:
```bash
# Crie um arquivo .env na raiz do projeto
echo "OPENAI_API_KEY=sua_chave_da_openai_aqui" > .env
```

4. **Configure o GitHub Secrets**:
   - Vá para Settings > Secrets and variables > Actions
   - Adicione `OPENAI_API_KEY` com sua chave da OpenAI

## 🔧 Como Usar

### Teste Local
```bash
# Execute a análise localmente
npm run review

# Ou diretamente
node review.js
```

### GitHub Actions
O sistema funciona automaticamente quando você:
- Abre um Pull Request
- Atualiza um Pull Request existente
- Executa manualmente via Actions tab

## 📁 Estrutura do Projeto

```
├── .github/
│   └── workflows/
│       └── ai-review.yml      # GitHub Action
├── index.js                   # Arquivo principal
├── review.js                  # Script de análise
├── package.json              # Dependências e scripts
├── .gitignore               # Arquivos ignorados
└── README.md                # Este arquivo
```

## 🔑 Configuração da OpenAI

1. Acesse [OpenAI Platform](https://platform.openai.com/api-keys)
2. Crie uma nova API key
3. Adicione a chave no arquivo `.env` (local) e GitHub Secrets (Actions)

## 🎯 Como Funciona

1. **Captura de Mudanças**: O sistema captura o `git diff` das mudanças
2. **Análise IA**: Envia o código para GPT-3.5-turbo com prompt específico
3. **Feedback**: Recebe análise detalhada sobre qualidade, boas práticas, bugs, etc.
4. **Comentário**: Adiciona automaticamente o feedback como comentário no PR

## 📝 Exemplo de Feedback

A IA analisa:
- ✅ Qualidade do código
- ✅ Boas práticas
- ✅ Possíveis bugs
- ✅ Sugestões de melhoria
- ✅ Segurança
- ✅ Performance

## 🚨 Troubleshooting

### Erro: "OPENAI_API_KEY não encontrada"
- Verifique se o arquivo `.env` existe
- Confirme se a variável está configurada no GitHub Secrets

### Erro: "Falha na comunicação com a API da OpenAI"
- Verifique se sua chave da API é válida
- Confirme se tem créditos disponíveis na OpenAI

### Nenhuma mudança detectada
- Certifique-se de que há commits na branch
- Verifique se o git está configurado corretamente

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

---

**Desenvolvido com ❤️ para melhorar a qualidade do código!**
