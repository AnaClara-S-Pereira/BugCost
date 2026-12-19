<h1>
  <img src="public/logo.png" alt="Logo do BugCost" width="40" align="center" />
  BugCost
</h1>

> Traduzindo falhas técnicas e instabilidades em impacto financeiro real para o seu negócio.

![Dashboard do BugCost](public/previa/painel.jpg)

---

## Sobre o projeto

Durante o desenvolvimento e a manutenção de softwares, é comum lidar com logs de erro enormes, cheios de *stack traces* complexos. Para gerentes de produto, diretores e times de negócio, um log de erro sozinho não mostra a urgência do problema.

O **BugCost** foi criado para ligar o time técnico à área de negócios. A plataforma lê o arquivo de log, estima por quanto tempo o sistema ficou fora do ar e cruza esse tempo com o faturamento da empresa.

O resultado é um diagnóstico claro: **quanto dinheiro foi perdido**, **qual o nível de risco** e **qual código pode corrigir o problema**.

## O problema que resolvemos

- **Falta de visibilidade financeira:** o time de produto não sabe qual bug priorizar primeiro.
- **Diagnóstico demorado:** ler logs extensos manualmente consome horas da engenharia.
- **Ruído de comunicação:** é difícil justificar investimento em infraestrutura para quem decide.

## Como funciona

1. **Envio dos dados:** a pessoa informa o faturamento mensal da empresa e envia o arquivo de log (`.log` ou `.txt`).
2. **Análise:** uma IA lê o log, identifica os erros, estima os minutos fora do ar e classifica o risco.
3. **Cálculo do prejuízo:** o faturamento mensal é dividido por 43.200 (minutos de um mês de 30 dias) e multiplicado pelos minutos fora do ar.
4. **Resultado:** o dashboard mostra o prejuízo, os erros, o risco e a correção sugerida. Dá para exportar tudo em um relatório em PDF.

```text
prejuízo = (faturamento mensal ÷ 43.200) × minutos fora do ar
```

## Funcionalidades

- **Página inicial:** apresenta o produto com imagens das telas, comparação com a leitura manual do log, para quem é e perguntas frequentes.
- **Envio do log:** formulário com faturamento e upload do arquivo (clicando ou arrastando). O faturamento digitado fica salvo para a próxima análise, e há um log de exemplo para testar.
- **Dashboard:** mostra prejuízo, quantidade de erros, tempo fora do ar, nível de risco, resumo e impacto no negócio.
- **Painel de erros:** lista os erros encontrados e o código de correção sugerido, com botão para copiar.
- **Relatório em PDF:** tem pré-visualização na tela e pode ser baixado para enviar a gestores.
- **Conta:** cadastro e login.
- **Perfil:** foto e dados da pessoa, totais das análises, histórico (dá para reabrir ou apagar cada uma), troca de senha e exclusão da conta.
- **API com plano reserva:** se um modelo de IA estiver indisponível ou com limite de uso, a API tenta o próximo da lista. Se nenhum responder, o dashboard mostra um exemplo com o aviso de **dados simulados**, que não entra no histórico.

## Onde os dados ficam

- Não há banco de dados: contas e histórico ficam no `localStorage`, então valem somente no navegador em que foram criados.
- A senha não é guardada em texto puro (SHA-256 com sal). É um login local, sem a segurança de um servidor.
- O conteúdo do log é enviado para a Mistral AI fazer a análise. Evite enviar logs com senhas, tokens ou dados pessoais.
- No histórico, o mesmo log conta uma vez só: a análise mais recente substitui a anterior. São guardadas as 200 mais recentes.

## Tecnologias

- **Framework:** Next.js 16 (App Router) e React 19
- **Linguagem:** TypeScript
- **Estilo:** Tailwind CSS 4
- **IA:** Mistral AI (`@mistralai/mistralai`)
- **Ícones:** Lucide React
- **Relatório em PDF:** html2pdf.js

## Como rodar localmente

### Pré-requisitos

- Node.js 20.9 ou superior
- NPM
- Uma chave de API da [Mistral AI](https://console.mistral.ai/)

### Passo a passo

1. Clone o repositório:

```bash
git clone https://github.com/AnaClara-S-Pereira/BugCost.git
cd BugCost
```

2. Instale as dependências:

```bash
npm install
```

3. Crie o arquivo `.env.local` na raiz do projeto com a sua chave:

```env
MISTRAL_API_KEY=sua_chave_aqui
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Outros comandos

- `npm run build`: gera a versão de produção
- `npm run start`: roda a versão de produção
- `npm run lint`: verifica o código com o ESLint

## Estrutura

```text
app/
  page.tsx        página inicial
  enviar/         envio do log
  dashboard/      resultado e relatório em PDF
  conta/          cadastro e login
  perfil/         perfil e histórico
  api/analisar/   chamada da IA e cálculo do prejuízo
  conta.ts        contas e histórico no navegador
  estilos.css     estilos compartilhados
public/           imagens e vídeos
```
