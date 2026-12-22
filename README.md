# Blog | Aplicação Full Stack

Projeto de um blog com área pública para leitura de artigos e painel administrativo para publicação de conteúdo. Desenvolvido com JavaScript no frontend e no backend, reúne interface em React, API em Node.js e persistência em MySQL.

O objetivo do projeto é colocar em prática o desenvolvimento de uma aplicação web integrada: da construção das telas e navegação até a criação de endpoints, autenticação e consultas ao banco de dados.

## Sobre a aplicação

Na área pública, o visitante pode explorar as publicações, acessar o conteúdo completo de um artigo e navegar pelos posts de uma categoria. O painel administrativo conta com acesso por login, listagem paginada de artigos e formulários para criar publicações com imagem de capa e cadastrar categorias.

## Organização do repositório

O projeto está dividido em duas aplicações:

| Pasta | Responsabilidade | Tecnologias principais |
| --- | --- | --- |
| [blog-front](./blog-front) | Interface pública e painel administrativo | React, Vite, React Router e Tailwind CSS |
| [blog-template](./blog-template) | API, autenticação, upload de imagens e acesso ao banco | Node.js, Express, MySQL, JWT, bcrypt e Multer |

### Frontend — blog-front

- Interface responsiva com componentes reutilizáveis.
- Páginas de listagem, leitura de artigos e navegação por categoria.
- Login e proteção das rotas do painel com React Context.
- Consumo da API com Fetch e envio de arquivos com FormData.
- Paginação no painel e tratamento de estados de carregamento, erro e listas vazias.

### Backend — blog-template

- API HTTP com rotas de usuários, autenticação, categorias e artigos.
- Organização em rotas, middlewares, controllers, services e models.
- Autenticação com JWT e armazenamento de senhas com hash bcrypt.
- Persistência em MySQL com consultas parametrizadas.
- Upload de imagem com limites de tamanho e tipos permitidos.
- Paginação de artigos e documentação interativa com Swagger/OpenAPI.
- Testes da documentação, cobertura das rotas e respostas básicas da API.

## Conhecimentos aplicados

Este projeto demonstra a integração entre frontend e backend, o gerenciamento de estado e navegação no React, a construção de uma API com separação de responsabilidades e o uso de banco de dados relacional. Também explora autenticação, validação de entradas, tratamento de erros e documentação de endpoints.

## Documentação da API

As rotas, parâmetros, exemplos de entrada e respostas estão disponíveis no [Swagger UI](http://localhost:3000/api-docs/).

O link é local e fica acessível com o backend em execução na porta 3000. O contrato também pode ser consultado diretamente no [arquivo OpenAPI](./blog-template/src/docs/openapi.js).

Projeto de estudo e portfólio. As limitações conhecidas das rotas estão descritas na documentação da API.
