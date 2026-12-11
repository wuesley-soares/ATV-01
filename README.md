# Sistema de Controle de Estoque – ATV-01

## 1. Sobre o projeto

Sistema de controle de estoque desenvolvido como atividade da disciplina de Dispositivos Móveis. A aplicação disponibiliza uma API REST para gerenciamento de produtos, categorias e movimentações de estoque.

O sistema permite cadastrar e consultar produtos, organizar itens por categorias e registrar entradas e saídas de mercadorias, mantendo o controle das quantidades disponíveis.

## 2. Tecnologias utilizadas

- **Node.js** – ambiente de execução.
- **NestJS** – framework para desenvolvimento da API.
- **TypeScript** – linguagem de programação.
- **PostgreSQL** – banco de dados relacional.
- **Prisma ORM** – mapeamento e gerenciamento do banco de dados.
- **Swagger** – documentação e testes das rotas da API.
- **Class Validator** – validação dos dados recebidos pela API.

## 3. Funcionalidades implementadas

### Produtos
- Listagem de produtos.
- Consulta de produto por ID.
- Cadastro de produtos.
- Associação de produtos às categorias.
- Validação dos dados cadastrados.
- Verificação da existência da categoria informada.

### Movimentações
- Listagem de movimentações.
- Cadastro de movimentações.
- Registro de entradas e saídas.
- Atualização da quantidade em estoque.
- Validação de quantidades.
- Verificação da existência do produto relacionado.

## 4. Requisitos para execução

Antes de executar o projeto, é necessário possuir:

- Node.js e npm instalados.
- PostgreSQL instalado e em execução.
- Banco de dados criado.
- Git (opcional, para clonar o repositório).

## 5. Instalação e configuração

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` na raiz do backend e configure a conexão com o PostgreSQL:

```env
DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/estoque?schema=public"
```

Substitua `USUARIO` e `SENHA` pelas credenciais configuradas no PostgreSQL.

## 6. Configuração do banco de dados

Gere o Prisma Client:

```bash
npx prisma generate
```

Execute as migrações:

```bash
npx prisma migrate dev
```

Execute a carga inicial de dados:

```bash
npx prisma db seed
```

O comando seed cadastra os dados iniciais necessários para utilização da aplicação.

## 7. Executando o projeto

Para iniciar o servidor em modo de desenvolvimento:

```bash
npm run start:dev
```

Para compilar o projeto:

```bash
npm run build
```

Após iniciar o servidor, a API estará disponível em:

```text
http://localhost:3000
```

## 8. Documentação e testes com Swagger

A documentação interativa da API foi utilizada para executar e verificar as rotas implementadas.

Por meio do Swagger é possível:

- Visualizar os endpoints disponíveis.
- Informar parâmetros e dados JSON.
- Executar requisições HTTP.
- Consultar os códigos de resposta.
- Verificar os dados retornados pela API.
- Testar situações de erro e validação.

**Documentação Swagger:** utilizar o endereço configurado no projeto.

## 9. Evidências dos testes

Foram realizados testes utilizando o Swagger, contemplando operações válidas e situações de erro.

Os prints das execuções estão organizados por módulo na pasta `docs/prints/`.

### 9.1 Produtos

| Evidência | Descrição |
|---|---|
| `produtos-listar.png` | Listagem dos produtos cadastrados. |
| `produtos-consultar.png` | Consulta de produto por ID. |
| `produtos-cadastrar.png` | Cadastro de produto com sucesso. |
| `produtos-erro-validacao.png` | Validação de dados inválidos. |
| `produtos-campo-extra.png` | Rejeição de propriedade não permitida. |
| `produtos-categoria-inexistente.png` | Tentativa de cadastro com categoria inexistente. |
| `produtos-consulta-404.png` | Consulta de produto inexistente. |

### 9.2 Movimentações

| Evidência | Descrição |
|---|---|
| `movimentacoes-listar.png` | Listagem das movimentações. |
| `movimentacoes-cadastrar.png` | Cadastro de movimentação de entrada. |
| `movimentacoes-quantidade-negativa-400.png` | Rejeição de quantidade negativa. |
| `movimentacoes-produto-inexistente-404.png` | Tentativa de movimentação de produto inexistente. |

Os testes demonstram o funcionamento dos endpoints e os mecanismos de validação implementados.

## 10. Considerações finais

O desenvolvimento da atividade possibilitou aplicar conceitos de desenvolvimento de APIs REST, integração com banco de dados relacional, utilização de ORM, validação de dados e documentação de serviços.

Os testes realizados com Swagger permitiram verificar as respostas da aplicação em operações válidas e inválidas, contribuindo para a avaliação do comportamento dos endpoints implementados.