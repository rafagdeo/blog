const json = (schema, example) => ({
  'application/json': { schema, ...(example ? { example } : {}) },
});
const messageSchema = {
  type: 'object',
  properties: { status: { type: 'integer' }, message: { type: 'string' } },
};
const message = (description, status, text) => ({
  description,
  content: json(messageSchema, { status, message: text }),
});
const ref = (name) => ({ $ref: `#/components/schemas/${name}` });
const result = (description, schema) => ({
  description,
  content: json({ type: 'object', properties: {
    status: { type: 'integer' }, message: schema,
  } }),
});
const body = (schema) => ({ required: true, content: json(schema) });
const pathParameter = (name, description, schema = { type: 'string' }) => ({
  name, in: 'path', required: true, description, schema,
});
const secured = [{ bearerAuth: [] }];
const unauthorized = message('Autenticação ausente, inválida ou expirada', 401, 'Autenticação necessária');
const categoryBody = {
  type: 'object', required: ['name'],
  properties: { name: { type: 'string', example: 'Tecnologia' } },
};

module.exports = {
  openapi: '3.0.3',
  info: {
    title: 'API do Blog',
    version: '1.0.0',
    description: 'Todas as rotas de negócio do backend: status, autenticação, usuários, categorias e artigos. As operações executam requisições reais, incluindo gravações e exclusões no banco. A documentação descreve o comportamento atual e indica limitações conhecidas.',
  },
  servers: [{ url: '/', description: 'Servidor que está servindo esta documentação' }],
  tags: [{ name: 'Status' }, { name: 'Autenticação' }, { name: 'Usuários' }, { name: 'Categorias' }, { name: 'Artigos' }],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
    },
    schemas: {
      Usuario: {
        type: 'object', properties: {
          id: { type: 'integer' }, name: { type: 'string' },
          email: { type: 'string' }, phone: { type: 'string' },
        },
      },
      Categoria: {
        type: 'object', properties: {
          id: { type: 'integer' }, name: { type: 'string' }, slug: { type: 'string' },
        },
      },
      Artigo: {
        type: 'object',
        description: 'As listagens usam articles.*; outros campos da tabela podem aparecer. category_name aparece na listagem geral e no detalhe; user_name apenas no detalhe.',
        properties: {
          id: { type: 'integer' }, title: { type: 'string' },
          short_description: { type: 'string' }, description: { type: 'string' },
          slug: { type: 'string' }, primary_image: { type: 'string', nullable: true },
          status: { type: 'string' }, created_at: { type: 'string', format: 'date-time' },
          category_id: { type: 'integer' }, user_id: { type: 'integer' },
          category_name: { type: 'string', nullable: true },
          user_name: { type: 'string', nullable: true },
        },
      },
      Paginacao: {
        type: 'object', properties: {
          page: { type: 'integer', example: 1 }, limit: { type: 'integer', example: 10 },
          total: { type: 'integer' }, totalPages: { type: 'integer' },
          hasNextPage: { type: 'boolean' }, hasPreviousPage: { type: 'boolean' },
        },
      },
      Cadastro: {
        type: 'object',
        required: ['name', 'email', 'phone', 'pass', 'confirmPass'],
        properties: {
          name: { type: 'string', example: 'Ana Silva' },
          email: { type: 'string', example: 'ana@example.com' },
          phone: { type: 'string', example: '81999990000' },
          pass: { type: 'string', format: 'password', example: 'SenhaDeExemplo123!' },
          confirmPass: { type: 'string', format: 'password', example: 'SenhaDeExemplo123!' },
        },
        description: 'Contrato atual: a senha se chama pass, e confirmPass deve ter o mesmo valor. O serviço atual verifica os tipos, mas não valida formato do e-mail nem força da senha.',
      },
      Login: {
        type: 'object', required: ['email', 'password'],
        properties: {
          email: { type: 'string', example: 'ana@example.com' },
          password: { type: 'string', format: 'password', example: 'SenhaDeExemplo123!' },
        },
      },
    },
  },
  paths: {
    '/api/user/{email}': {
      get: {
        tags: ['Usuários'], summary: 'Consultar usuário por e-mail', security: secured,
        parameters: [pathParameter('email', 'E-mail do usuário', { type: 'string', example: 'ana@example.com' })],
        description: 'No comportamento atual, um usuário não encontrado retorna 500 com a mensagem incorreta "Já existe um usuário com esse e-mail".',
        responses: {
          200: result('Usuário encontrado', ref('Usuario')),
          401: unauthorized,
          500: message('Usuário não encontrado ou falha no banco', 500, 'Já existe um usuário com esse e-mail'),
        },
      },
    },
    '/api/delete-user': {
      delete: {
        tags: ['Usuários'], summary: 'Desativar usuário por e-mail', security: secured,
        description: 'Exclusão lógica: preenche deleted_at. O e-mail é enviado no corpo JSON.',
        requestBody: body({ type: 'object', required: ['email'], properties: {
          email: { type: 'string', example: 'ana@example.com' },
        } }),
        responses: {
          200: message('Usuário desativado', 200, 'Usuário deletado com sucesso'),
          401: unauthorized,
          500: message('Usuário não encontrado ou falha no banco', 500, 'Usuário não encontrado'),
        },
      },
    },
    '/api/create-category': {
      post: {
        tags: ['Categorias'], summary: 'Criar categoria', security: secured,
        requestBody: body(categoryBody),
        description: 'O backend gera o slug a partir do nome e retorna o ID em message. A criação responde 200; erros de validação e duplicidade retornam 500.',
        responses: {
          200: result('ID da categoria criada', { type: 'integer', example: 1 }),
          401: unauthorized,
          500: message('Falha ao criar categoria', 500, 'Categoria já cadastrada'),
        },
      },
    },
    '/api/categories': {
      get: {
        tags: ['Categorias'], summary: 'Listar categorias',
        responses: {
          200: result('Lista de categorias, possivelmente vazia', { type: 'array', items: ref('Categoria') }),
          400: message('Falha ao consultar categorias', 400, 'Error to get all categories'),
        },
      },
    },
    // OpenAPI não permite dois templates equivalentes como {id} e {slug}.
    // O nome único {value} representa o mesmo segmento, com significado por método.
    '/api/categories/{value}': {
      put: {
        tags: ['Categorias'], summary: 'Atualizar categoria pelo ID', security: secured,
        parameters: [pathParameter('value', 'ID numérico da categoria (req.params.id no Express)', { type: 'integer', minimum: 1, example: 1 })],
        requestBody: body(categoryBody),
        responses: {
          200: message('Categoria atualizada', 200, 'Categoria atualizada com sucesso'),
          400: message('Dados inválidos ou falha na atualização', 400, 'ID da categoria inválido'),
          401: unauthorized,
          404: message('Categoria não encontrada', 404, 'Categoria não encontrada'),
        },
      },
      get: {
        tags: ['Artigos'], summary: 'Listar artigos pelo slug da categoria',
        parameters: [pathParameter('value', 'Slug da categoria (req.params.slug no Express)', { type: 'string', example: 'tecnologia' })],
        description: 'Retorna todos os artigos da categoria, sem paginação. Categoria inexistente ou sem artigos resulta em lista vazia.',
        responses: {
          200: result('Artigos da categoria', { type: 'array', items: ref('Artigo') }),
          500: message('Falha no servidor', 500, 'Erro interno do servidor'),
        },
      },
    },
    '/api/category/{id}': {
      get: {
        tags: ['Categorias'], summary: 'Consultar categoria pelo ID',
        parameters: [pathParameter('id', 'ID da categoria', { type: 'integer', minimum: 1, example: 1 })],
        description: 'Limitação atual: o serviço repassa um valor simples, mas o model espera um objeto { id, name }. A consulta falha com 400. O formato esperado em caso de sucesso é um array de categorias.',
        responses: {
          200: result('Categorias encontradas', { type: 'array', items: ref('Categoria') }),
          400: message('Falha na consulta atual', 400, 'Informe o ID ou o nome da categoria'),
        },
      },
    },
    '/api/category/': {
      delete: {
        tags: ['Categorias'], summary: 'Excluir categoria pelo ID', security: secured,
        requestBody: body({ type: 'object', required: ['id'], properties: {
          id: { type: 'integer', minimum: 1, example: 1 },
        } }),
        description: 'Limitação atual: o serviço chama categoriesModal.deleteCategory, mas essa função não existe no model. Após autenticar, a operação retorna 400 e não exclui a categoria.',
        responses: {
          400: message('Exclusão ainda não implementada no model', 400, 'categoriesModal.deleteCategory is not a function'),
          401: unauthorized,
        },
      },
    },
    '/api/create-post': {
      post: {
        tags: ['Artigos'], summary: 'Criar artigo com uma imagem', security: secured,
        description: 'Envie multipart/form-data. images recebe um único arquivo JPEG, PNG ou WebP de até 5 MiB. category é o ID da categoria; user é o e-mail do autor. status é um texto não vazio, sem enum definido pelo serviço; possíveis restrições adicionais dependem do banco.',
        requestBody: { required: true, content: {
          'multipart/form-data': { schema: {
            type: 'object', required: ['title', 'shortDescription', 'description', 'status', 'category', 'user', 'images'],
            properties: {
              title: { type: 'string', example: 'Meu primeiro artigo' },
              shortDescription: { type: 'string', example: 'Uma introdução ao blog' },
              description: { type: 'string', example: 'Conteúdo completo do artigo.' },
              status: { type: 'string', example: 'published' },
              category: { type: 'integer', minimum: 1, example: 1 },
              user: { type: 'string', example: 'ana@example.com' },
              images: { type: 'string', format: 'binary', description: 'Uma imagem de até 5 MiB' },
            },
          } },
        } },
        responses: {
          201: message('Artigo criado', 201, 'Created successfuly'),
          400: message('Campo ou upload inválido', 400, 'A imagem principal é obrigatória'),
          401: unauthorized,
          413: message('Arquivo excede 5 MiB', 413, 'File too large'),
          500: message('Falha na persistência, categoria ou autor inválido', 500, 'Erro interno do servidor'),
        },
      },
    },
    '/api/articles': {
      get: {
        tags: ['Artigos'], summary: 'Listar artigos com paginação',
        parameters: [
          { name: 'page', in: 'query', description: 'Página desejada', schema: { type: 'integer', minimum: 1, default: 1 } },
          { name: 'limit', in: 'query', description: 'Quantidade por página', schema: { type: 'integer', minimum: 1, maximum: 100, default: 10 } },
        ],
        responses: {
          200: { description: 'Artigos em ordem decrescente de ID e dados de paginação', content: json({
            type: 'object', properties: {
              status: { type: 'integer', example: 200 },
              message: { type: 'array', items: ref('Artigo') }, pagination: ref('Paginacao'),
            },
          }) },
          400: message('Paginação inválida', 400, 'page deve ser um inteiro positivo e limit deve estar entre 1 e 100'),
          500: message('Falha no servidor', 500, 'Erro interno do servidor'),
        },
      },
    },
    '/api/articles/{id}': {
      get: {
        tags: ['Artigos'], summary: 'Consultar artigo pelo ID',
        parameters: [pathParameter('id', 'ID do artigo', { type: 'integer', minimum: 1, example: 1 })],
        responses: {
          200: result('Artigo encontrado, incluindo nomes do autor e da categoria', ref('Artigo')),
          400: { description: 'Artigo não encontrado. O corpo atual contém apenas status: 400, pois message é undefined.', content: json({
            type: 'object', properties: { status: { type: 'integer', example: 400 } },
          }) },
          500: message('Falha na consulta', 500, 'Erro ao consultar artigo'),
        },
      },
    },
    '/api/health': {
      get: {
        tags: ['Status'], summary: 'Verificar se o servidor responde',
        description: 'Não consulta o banco nem verifica a disponibilidade de outros serviços.',
        responses: {
          200: {
            description: 'Servidor respondendo',
            content: json({
              type: 'object', properties: {
                status: { type: 'string', enum: ['ok'] }, message: { type: 'string' },
              }
            }, { status: 'ok', message: 'API do blog funcionando' }),
          },
        },
      },
    },
    '/api/create-user': {
      post: {
        tags: ['Autenticação'], summary: 'Cadastrar um usuário',
        description: 'Cria o usuário no MySQL. Não autentica e não retorna accessToken. No comportamento atual, erros de validação e e-mail duplicado também retornam 500.',
        requestBody: { required: true, content: json({ $ref: '#/components/schemas/Cadastro' }) },
        responses: {
          201: message('Usuário criado', 201, 'Usuário criado com sucesso'),
          500: message('Erro de validação ou persistência', 500, 'a senha precisa ser válido'),
        },
      },
    },
    '/api/login': {
      post: {
        tags: ['Autenticação'], summary: 'Entrar e obter um token',
        requestBody: { required: true, content: json({ $ref: '#/components/schemas/Login' }) },
        responses: {
          200: {
            description: 'Login realizado',
            content: json({
              type: 'object', properties: {
                status: { type: 'integer' }, message: { type: 'string' },
                accessToken: { type: 'string' },
                user: {
                  type: 'object', properties: {
                    id: { type: 'integer' }, name: { type: 'string' }, email: { type: 'string' },
                  }
                },
              }
            }),
          },
          400: message('Campos ausentes ou vazios', 400, 'Informe um e-mail válido'),
          401: message('Credenciais inválidas', 401, 'E-mail ou senha inválidos'),
          500: message('Erro no servidor', 500, 'Erro interno do servidor'),
        },
      },
    },
    '/api/me': {
      get: {
        tags: ['Autenticação'], summary: 'Verificar o token da sessão',
        description: 'Valida o token e retorna seu identificador de usuário. Não consulta o perfil no banco.',
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: 'Token válido',
            content: json({
              type: 'object', properties: {
                message: { type: 'string' }, userId: { type: 'string' },
              }
            }, { message: 'Token verificado com sucesso', userId: '1' }),
          },
          401: message('Token ausente, inválido ou expirado', 401, 'Autenticação necessária'),
        },
      },
    },
  },
};
