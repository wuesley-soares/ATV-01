# API de Controle de Estoque — Backend

Backend desenvolvido com NestJS, Prisma e PostgreSQL.

## Requisitos

- Node.js 20 ou superior
- Docker e Docker Compose
- npm

## Configuração

1. Entre na pasta `backend`.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie o arquivo `.env` na pasta `backend` com a URL do PostgreSQL local:

   ```env
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/estoque?schema=public"
   ```

4. Na raiz do projeto, inicie o banco:

   ```bash
   docker compose up -d
   ```

5. Ainda na pasta `backend`, aplique as migrations, gere o Prisma Client e execute o seed:

   ```bash
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   ```

6. Inicie a API:

   ```bash
   npm run start:dev
   ```

A API ficará disponível em `http://localhost:3000` e a documentação Swagger em `http://localhost:3000/api`.

## Rotas implementadas

### Produtos

| Método | Rota | Descrição |
|---|---|---|
| GET | `/produtos` | Lista produtos por nome, incluindo categoria |
| GET | `/produtos/:id` | Consulta produto por ID, incluindo categoria |
| POST | `/produtos` | Cadastra produto |
| DELETE | `/produtos/:id` | Remove produto sem movimentações |

Exemplo de corpo para `POST /produtos`:

```json
{
  "nome": "Suco de Uva",
  "preco": 6.0,
  "quantidade": 10,
  "categoriaId": 1
}
```

### Movimentações

| Método | Rota | Descrição |
|---|---|---|
| GET | `/movimentacoes` | Lista movimentações da mais recente para a mais antiga |
| POST | `/movimentacoes` | Registra entrada ou saída e atualiza o estoque |

Exemplo de corpo para `POST /movimentacoes`:

```json
{
  "produtoId": 1,
  "tipo": "ENTRADA",
  "quantidade": 10
}
```

Para uma saída, utilize `"tipo": "SAIDA"`. Se a quantidade solicitada superar o estoque disponível, a API retorna HTTP 400 e não registra a movimentação. A atualização do estoque e a criação do registro são executadas na mesma transação.

## Validação e documentação

- Os DTOs validam os campos recebidos e apresentam mensagens em português.
- Campos extras são recusados pela validação global (`whitelist` e `forbidNonWhitelisted`).
- Swagger documenta as rotas em `/api`, agrupadas pelas tags `produtos` e `movimentacoes`.

## Evidências para entrega

Inclua nesta seção capturas reais da execução das rotas. Salve as imagens na pasta `docs/evidencias/` e mantenha os nomes abaixo. As capturas devem mostrar a requisição, o status HTTP e a resposta.

### Swagger

![Documentação Swagger com as tags produtos e movimentacoes](docs/evidencias/swagger.png)

### Produtos

![GET /produtos — listagem](docs/evidencias/produtos-listar.png)

![GET /produtos/:id — consulta](docs/evidencias/produtos-consultar.png)

![POST /produtos — cadastro](docs/evidencias/produtos-cadastrar.png)

![POST /produtos — erro de validação ou categoria inexistente](docs/evidencias/produtos-erro.png)

![DELETE /produtos/:id — remoção](docs/evidencias/produtos-remover.png)

### Movimentações

![GET /movimentacoes — histórico](docs/evidencias/movimentacoes-listar.png)

![POST /movimentacoes — entrada ou saída](docs/evidencias/movimentacoes-cadastrar.png)

![POST /movimentacoes — erro de estoque insuficiente ou validação](docs/evidencias/movimentacoes-erro.png)

> Antes de entregar, substitua/adicone as capturas reais. Não envie imagens ilustrativas como se fossem execuções da API.
