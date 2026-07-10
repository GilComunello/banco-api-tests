# banco-api-tests

Testes automatizados de API para uma **API bancária**, cobrindo autenticação e transferências, com validação de regras de negócio (ex.: valor mínimo de transferência) e geração de relatório em HTML.

## Objetivo

Validar, de forma automatizada, os contratos e as regras de negócio dos principais endpoints da API do banco:

- **`POST /login`** — autenticação, retornando um token em formato string.
- **`POST /transferencias`** — transferência entre contas, autenticada via `Bearer token`, verificando regras como:
  - valor **≥ R$ 10,00** → `201 Created`;
  - valor **< R$ 10,00** → `422 Unprocessable Entity`.

Os testes usam corpos de requisição versionados em `fixtures/` e um helper de autenticação que obtém o token antes dos cenários protegidos. Ao final, é gerado um relatório navegável em HTML.

## Stack utilizada

- **[Node.js](https://nodejs.org/en/docs)** (JavaScript)
- **[Mocha](https://mochajs.org/)** — test runner (estrutura `describe`/`it`)
- **[Chai](https://www.chaijs.com/)** — biblioteca de asserções (`expect`)
- **[Supertest](https://github.com/ladjs/supertest#readme)** — requisições HTTP para testar a API
- **[Mochawesome](https://github.com/adamgruber/mochawesome#readme)** — reporter que gera o relatório de testes
- **[mochawesome-report-generator](https://github.com/adamgruber/mochawesome-report-generator#readme)** — geração do relatório HTML a partir do resultado
- **[dotenv](https://github.com/motdotla/dotenv#readme)** — carregamento de variáveis de ambiente a partir do `.env`

## Estrutura de diretórios

```
banco-api-tests/
├── fixtures/                 # Corpos de requisição em JSON (dados de teste)
│   ├── postLogin.json        # credenciais de login (username, senha)
│   └── postTransferencias.json
├── helpers/                  # Utilitários reutilizáveis pelos testes
│   └── autenticacao.js       # obterToken(usuario, senha) → faz POST /login e retorna o token
├── .env                      # Variáveis de ambiente (NÃO versionado)
├── .gitignore                # Ignora node_modules/, mochawesome-reports/ e .env
├── package.json
└── package-lock.json
```

> O padrão de execução (`package.json`) procura os testes em `./test/**/*.test.js`, então novos arquivos `*.test.js` dentro de `test/` são incluídos automaticamente.

## Configuração do `.env`

O projeto usa `dotenv`, e o arquivo `.env` **não é versionado** (está no `.gitignore`). Crie um `.env` na raiz do projeto com a URL base da API:

```env
BASE_URL=http://localhost:3000
```

- `BASE_URL` — endereço base da API bancária sob teste, usado pelo Supertest (`request(process.env.BASE_URL)`). Aponte para onde a API estiver rodando (local ou remota).

> As credenciais usadas no login ficam em `fixtures/postLogin.json` (ex.: `username` e `senha`). Por serem dados de um ambiente de teste, ficam versionadas — não coloque credenciais reais ou sensíveis aí.

## Pré-requisitos

- **Node.js 18+** e **npm** instalados.
- A **API bancária em execução** e acessível na `BASE_URL` configurada.

## Como executar os testes

Instale as dependências:

```bash
npm install
```

Rode a suíte de testes:

```bash
npm test
```

Esse comando executa, conforme definido no `package.json`:

```bash
mocha ./test/**/*.test.js --timeout=200000 --reporter mochawesome
```

O `--timeout=200000` dá margem para chamadas de rede mais lentas, e o `--reporter mochawesome` gera o relatório.

## Relatórios

Ao rodar `npm test`, o Mochawesome gera o relatório na pasta `mochawesome-reports/` (também ignorada pelo Git):

- **`mochawesome-reports/mochawesome.html`** — relatório navegável (abra no navegador).
- **`mochawesome-reports/mochawesome.json`** — resultado em JSON (útil para integrações/CI).

Para visualizar, abra o HTML no navegador, por exemplo:

```bash
# macOS
open mochawesome-reports/mochawesome.html
# Linux
xdg-open mochawesome-reports/mochawesome.html
# Windows (PowerShell)
start mochawesome-reports/mochawesome.html
```

## Links para a documentação das dependências

| Dependência | Documentação |
|---|---|
| Node.js | https://nodejs.org/en/docs |
| Mocha | https://mochajs.org/ |
| Chai | https://www.chaijs.com/ |
| Supertest | https://github.com/ladjs/supertest#readme |
| Mochawesome | https://github.com/adamgruber/mochawesome#readme |
| mochawesome-report-generator | https://github.com/adamgruber/mochawesome-report-generator#readme |
| dotenv | https://github.com/motdotla/dotenv#readme |
