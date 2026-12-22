# API do Blog: guia para aprender

Este backend usa Node.js, Express e MySQL. O Swagger documenta todas as 15 operações de negócio: status, cadastro, login, sessão, usuários, categorias e artigos.

## Rotas disponíveis no Swagger

| Método | Rota | Autenticação | Entrada principal |
| --- | --- | --- | --- |
| GET | `/api/health` | Pública | — |
| POST | `/api/create-user` | Pública | JSON com name, email, phone, pass, confirmPass |
| POST | `/api/login` | Pública | JSON com email, password |
| GET | `/api/me` | Bearer | — |
| GET | `/api/user/{email}` | Bearer | E-mail na URL |
| DELETE | `/api/delete-user` | Bearer | JSON com email |
| POST | `/api/create-category` | Bearer | JSON com name |
| GET | `/api/categories` | Pública | — |
| PUT | `/api/categories/{value}` | Bearer | ID na URL e JSON com name |
| GET | `/api/categories/{value}` | Pública | Slug da categoria na URL |
| GET | `/api/category/{id}` | Pública | ID na URL |
| DELETE | `/api/category/` | Bearer | JSON com id |
| POST | `/api/create-post` | Bearer | Multipart com title, shortDescription, description, status, category, user, images |
| GET | `/api/articles` | Pública | Query page e limit |
| GET | `/api/articles/{id}` | Pública | ID na URL |

O segmento `{value}` evita declarar dois templates equivalentes no OpenAPI. No Express, PUT usa `:id` e GET usa `:slug`; os endereços reais continuam iguais. Por exemplo, `PUT /api/categories/1` atualiza a categoria, enquanto `GET /api/categories/tecnologia` lista seus artigos.

Para criar um artigo, faça login, use **Authorize**, selecione uma imagem no campo `images` e preencha `category` com um ID existente e `user` com o e-mail de um autor cadastrado. O upload aceita uma imagem JPEG, PNG ou WebP de até 5 MiB. A listagem geral aceita `page` a partir de 1 e `limit` de 1 a 100.

Limitações existentes também estão descritas no Swagger: a consulta de categoria por ID passa um argumento incompatível com o model e retorna 400; a exclusão de categoria chama uma função ausente no model e retorna 400 após autenticar. Essas implementações não foram alteradas.

## 1. Executar

Dentro da pasta `blog-template`:

```sh
npm install
cp .env.example .env
npm start
```

Se `.env` já existir, preserve-o: não execute o `cp` novamente. Preencha `PORT=3000`, `JWT_SECRET` com um segredo próprio e as variáveis `DB_*` com a conexão do seu MySQL. Nunca publique o `.env` no Git. A aplicação exige `JWT_SECRET` para iniciar. Cadastro e login precisam do banco e da tabela `users` usada em `src/models/usersModel.js`; este guia não cria nem migra tabelas.

- Swagger UI: http://localhost:3000/api-docs/
- Documento OpenAPI em JSON: http://localhost:3000/api-docs.json
- Status do servidor: http://localhost:3000/api/health

Se você escolher outra porta, ajuste os endereços. O health informa apenas que o processo responde; ele não testa o MySQL.

## 2. O que é uma API?

Uma API é um contrato para um programa conversar com outro. Aqui, o navegador envia uma requisição HTTP e o backend devolve uma resposta HTTP. Não é necessário ter uma tela: curl, Swagger e outros programas também podem chamar a API.

Uma requisição tem:

- **Método:** a ação, como GET ou POST.
- **URL:** onde está o recurso ou operação, como `/api/login`.
- **Headers:** metadados; `Content-Type: application/json` informa o formato do corpo.
- **Body:** dados enviados, quando a operação precisa deles.

Uma resposta tem um código HTTP, headers e, normalmente neste projeto, um corpo JSON. JSON é um formato de dados: suas chaves e strings usam aspas duplas. Uma string JSON precisa ser convertida para objeto antes de acessar propriedades.

```http
POST /api/login
Content-Type: application/json

{"email":"ana@example.com","password":"SenhaDeExemplo123!"}
```

`express.json()` faz a conversão do corpo JSON para `req.body`. Ele precisa estar registrado antes das rotas que usam esse corpo. JSON malformado gera erro de parsing.

## 3. Métodos, parâmetros e códigos

| Método | Uso comum | Exemplo de desenho de API |
| --- | --- | --- |
| GET | Consultar | `GET /articles` |
| POST | Criar ou executar uma operação | `POST /articles`, `POST /login` |
| PUT | Substituir um recurso | `PUT /articles/7` |
| PATCH | Alterar parte de um recurso | `PATCH /articles/7` |
| DELETE | Remover um recurso | `DELETE /articles/7` |

Os exemplos acima mostram convenções; não são novas rotas implementadas. O projeto mantém seus endereços atuais, como `/api/create-user`.

Existem três lugares comuns para os dados:

- `req.params`: trecho variável da URL. Em `/api/articles/:id`, o valor de `/api/articles/7` vira `req.params.id`.
- `req.query`: filtro após `?`, por exemplo `/articles?page=2`. A rota precisa implementar o filtro para ele funcionar.
- `req.body`: corpo enviado, por exemplo os dados de cadastro.

Parâmetros de URL normalmente chegam como strings. Converta e valide antes de usar como número.

| Código | Significado comum |
| --- | --- |
| 200 | Operação concluída |
| 201 | Recurso criado |
| 204 | Sucesso sem corpo de resposta |
| 400 | Dados ou formato inválidos |
| 401 | Autenticação ausente ou inválida |
| 403 | Usuário autenticado sem permissão |
| 404 | Recurso não encontrado |
| 409 | Conflito, como e-mail já cadastrado |
| 500 | Falha inesperada no servidor |

O status real é o código HTTP enviado por `res.status(...)`. Uma propriedade `status` dentro do JSON é apenas um campo do corpo. No cadastro atual, erros de validação e duplicidade ainda retornam 500; o Swagger descreve isso como está implementado. Uma evolução seria distinguir 400, 409 e 500.

## 4. Como as camadas do seu projeto conversam

```text
Cliente → app.js → router → middleware → controller → service → model → MySQL
Cliente ← resposta JSON ← controller ← resultado ou erro ← demais camadas
```

- `app.js`: configura Express, parser JSON, CORS, documentação, rotas e tratamento geral de erros.
- `src/router/user.js`: associa método e URL à função responsável.
- `src/middleware/validateLogin.js`: verifica os campos antes do login. Um middleware pode responder e encerrar o fluxo ou chamar `next()` para continuar.
- `src/middleware/auth.js`: verifica a autenticação das rotas protegidas.
- `src/controller/userController.js`: lê a requisição, chama o serviço e decide a resposta HTTP.
- `src/services/usersServices.js`: aplica regras, compara senhas e coordena o cadastro/login.
- `src/models/usersModel.js`: executa SQL e retorna dados do banco.
- `src/database/db.js`: configura o pool de conexões MySQL.

Separar camadas facilita encontrar problemas e mudar regras sem misturar SQL com resposta HTTP. Para uma API minúscula, você pode começar em um arquivo e separar quando as responsabilidades crescerem.

`async` indica uma função que devolve uma Promise; `await` aguarda uma operação assíncrona, como consultar o banco. `try/catch` permite transformar falhas em respostas. Ao responder dentro de uma condição, use `return res...` para não continuar e tentar enviar uma segunda resposta.

## 5. Testar pelo Swagger

1. Abra `/api-docs/` e expanda `GET /api/health`.
2. Clique em **Try it out**, depois **Execute**. Deve retornar HTTP 200 com `status: "ok"`.
3. Com o MySQL preparado, expanda `POST /api/create-user`. Envie nome, e-mail, telefone, `pass` e `confirmPass` iguais. Use um e-mail de teste novo: essa operação grava no banco.
4. Execute `POST /api/login` usando o mesmo e-mail. Aqui a senha se chama `password`.
5. Copie o `accessToken` da resposta, clique em **Authorize** e cole apenas o token.
6. Execute `GET /api/me`. O Swagger envia `Authorization: Bearer SEU_TOKEN` e a API devolve o identificador.

Cadastrar e autenticar são operações distintas neste backend. O cadastro responde com uma mensagem; o login retorna o token. `/api/me` valida esse token, mas não busca o perfil no banco.

O formulário React atual envia `password` no cadastro, enquanto o serviço espera `pass`; também espera um token no retorno do cadastro. Esses pontos permanecem como estavam para você estudar o diagnóstico anterior.

## 6. Testar sem Swagger

```sh
curl -i http://localhost:3000/api/health

curl -i -X POST http://localhost:3000/api/create-user \
  -H 'Content-Type: application/json' \
  -d '{"name":"Ana Silva","email":"ana@example.com","phone":"81999990000","pass":"SenhaDeExemplo123!","confirmPass":"SenhaDeExemplo123!"}'

curl -i -X POST http://localhost:3000/api/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"ana@example.com","password":"SenhaDeExemplo123!"}'

curl -i http://localhost:3000/api/me \
  -H 'Authorization: Bearer COLE_AQUI_O_TOKEN_DO_LOGIN'
```

`-i` mostra o status e os headers. `-X` escolhe o método. `-H` adiciona um header. `-d` envia o corpo. Antes de repetir um POST, confira a resposta: repetir um cadastro pode gerar conflito de e-mail.

## 7. Como escrever uma API à mão

Para praticar em uma pasta separada, rode `npm init -y` e `npm install express`. Crie um arquivo `servidor.cjs`:

```js
const express = require('express');
const app = express();
app.use(express.json());

// Armazenamento didático: perde tudo quando o processo reinicia.
const tarefas = [];
let proximoId = 1;

app.get('/tarefas', (req, res) => {
  res.status(200).json(tarefas);
});

app.post('/tarefas', (req, res) => {
  const titulo = req.body?.titulo;
  if (typeof titulo !== 'string' || titulo.trim() === '') {
    return res.status(400).json({ message: 'Informe um título' });
  }

  const tarefa = { id: proximoId++, titulo: titulo.trim() };
  tarefas.push(tarefa);
  return res.status(201).json(tarefa);
});

app.listen(3001, () => console.log('API em http://localhost:3001'));
```

Execute `node servidor.cjs`. Envie `POST /tarefas` com `{"titulo":"Estudar HTTP"}` e consulte `GET /tarefas`. Essa é a base: receber, validar, executar uma regra e responder. Depois, extraia as funções para controller/service/model e substitua o array por uma consulta SQL.

Exercícios em ordem: buscar uma tarefa por ID, devolver 404 para um ID inexistente, alterar o título, remover uma tarefa e documentar cada operação. Defina antes quais dados entram, quais saem e quais erros podem acontecer.

## 8. Como escrever o Swagger à mão

OpenAPI é o formato do contrato. Swagger UI transforma esse contrato em uma interface de documentação e testes. Aqui o contrato é um objeto JavaScript em `src/docs/openapi.js`, exportado também como JSON em `/api-docs.json`.

```js
{
  openapi: '3.0.3',
  info: { title: 'Minha API', version: '1.0.0' },
  paths: {
    '/tarefas': {
      get: {
        summary: 'Listar tarefas',
        responses: { '200': { description: 'Lista retornada' } }
      }
    }
  }
}
```

Esse trecho mostra a estrutura de um contrato; salve-o como objeto exportado se for usá-lo em Node. Para servir com Express, instale `swagger-ui-express`, importe o contrato e registre:

```js
const swaggerUi = require('swagger-ui-express');
const contrato = require('./openapi');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(contrato));
```

- `openapi`: versão do formato, diferente da versão da sua aplicação em `info.version`.
- `paths`: URLs; cada uma contém operações como `get` e `post`.
- `parameters`: parâmetros de rota ou query. Na documentação, `/tarefas/:id` do Express vira `/tarefas/{id}` com um parâmetro obrigatório `in: 'path'`.
- `requestBody`: corpo esperado; dentro de `content`, indique `application/json` e seu `schema`.
- `responses`: códigos possíveis e formatos dos retornos.
- `schema`: estrutura e tipos; `required` lista campos obrigatórios de um objeto.
- `components.schemas`: modelos reutilizáveis por `$ref`, como o cadastro deste projeto.
- `components.securitySchemes`: forma de autenticação; `security` aplica essa exigência à operação.

Swagger não cria rotas, não implementa regras e não valida automaticamente os dados no Express. Alterou o contrato? Atualize também a implementação e confira se as respostas batem. A documentação inclui exemplos, mas o servidor continua responsável por validar entradas.

Referências: [corpos de requisição OpenAPI](https://swagger.io/docs/specification/v3_0/describing-request-body/) e [autenticação Bearer](https://swagger.io/docs/specification/v3_0/authentication/bearer-authentication/).

## 9. Fundamentos para continuar

- Valide no backend mesmo que o frontend já valide. Um cliente pode chamar a API diretamente.
- Use consultas SQL parametrizadas, como os `?` já usados no model. Não concatene entradas do usuário em SQL.
- Guarde hash de senha com biblioteca estabelecida, como o bcrypt já usado aqui. Não devolva senha nem hash nas respostas.
- Autenticação identifica o usuário; autorização verifica se ele pode agir sobre determinado recurso. Ter token não concede automaticamente permissão sobre todos os dados.
- CORS controla quais origens o navegador permite acessar; não substitui autenticação ou autorização. O projeto libera o frontend local em `http://localhost:5173`.
- Use HTTPS ao hospedar a API e mantenha credenciais em variáveis de ambiente.
- Persistência exige esquema do banco e migrações; instalar o pacote MySQL não cria tabelas.
- Teste sucesso, campos ausentes, credenciais inválidas, acesso sem token e indisponibilidade do banco. Retorne detalhes úteis ao cliente sem expor credenciais ou erros internos de SQL.

Para investigar um erro: confira método e URL, veja o body enviado na aba Network, compare com o serviço, leia o status e a resposta, consulte o log do servidor e então acompanhe a chamada até o model.
