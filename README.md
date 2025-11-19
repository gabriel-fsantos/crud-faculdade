# 🎓 CRUD de Alunos

API REST desenvolvida com **Express**, **MongoDB**, **Mongoose** e **TypeScript**, totalmente containerizada com **Docker**.

## 🚀 Tecnologias

- **Node.js** com **TypeScript**
- **Express** - Framework web
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **Docker & Docker Compose** - Containerização

## 📋 Pré-requisitos

- Docker
- Docker Compose

## 🔧 Instalação e Execução

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd crud-alunos
```

### 2. Inicie os containers com Docker Compose

```bash
docker-compose up --build
```

A API estará disponível em `http://localhost:3000`

### 3. Para parar os containers

```bash
docker-compose down
```

### 4. Para limpar os dados do banco (volumes)

```bash
docker-compose down -v
```

## 📚 Endpoints da API

### Base URL
```
http://localhost:3000/api
```

### Criar Aluno
```http
POST /api/alunos
Content-Type: application/json

{
  "nome": "João Silva",
  "email": "joao@example.com",
  "idade": 20,
  "curso": "Engenharia de Software",
  "matricula": "2024001"
}
```

### Listar Todos os Alunos
```http
GET /api/alunos
```

### Buscar Aluno por ID
```http
GET /api/alunos/:id
```

### Atualizar Aluno
```http
PUT /api/alunos/:id
Content-Type: application/json

{
  "nome": "João Silva Atualizado",
  "idade": 21
}
```

### Deletar Aluno
```http
DELETE /api/alunos/:id
```

## 📊 Modelo de Dados

```typescript
{
  nome: string;        // obrigatório
  email: string;       // obrigatório, único
  idade: number;       // obrigatório, > 0
  curso: string;       // obrigatório
  matricula: string;   // obrigatório, único
  createdAt: Date;     // gerado automaticamente
  updatedAt: Date;     // gerado automaticamente
}
```

## 🧪 Testando a API

### Usando curl

```bash
# Criar aluno
curl -X POST http://localhost:3000/api/alunos \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Maria Santos",
    "email": "maria@example.com",
    "idade": 22,
    "curso": "Ciência da Computação",
    "matricula": "2024002"
  }'

# Listar alunos
curl http://localhost:3000/api/alunos
```

### Usando ferramentas visuais
- **Postman**
- **Insomnia**
- **Thunder Client** (extensão VS Code)

## 🛠️ Desenvolvimento Local (sem Docker)

### 1. Instalar dependências
```bash
npm install
```

### 2. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/alunos-db
```

### 3. Certifique-se de que o MongoDB está rodando localmente

### 4. Execute em modo desenvolvimento
```bash
npm run dev
```

### 5. Build para produção
```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
crud-alunos/
├── src/
│   ├── config/
│   │   └── database.ts       # Configuração do MongoDB
│   ├── controllers/
│   │   └── alunoController.ts # Lógica dos endpoints
│   ├── models/
│   │   └── Aluno.ts          # Schema do Mongoose
│   ├── routes/
│   │   └── alunoRoutes.ts    # Rotas da API
│   ├── app.ts                # Configuração do Express
│   └── server.ts             # Ponto de entrada
├── Dockerfile                # Configuração do container
├── docker-compose.yml        # Orquestração de containers
├── tsconfig.json             # Configuração TypeScript
├── package.json
└── README.md
```

## 🐳 Containers

- **backend-alunos** - Aplicação Node.js (porta 3000)
- **mongodb-alunos** - Banco de dados MongoDB (porta 27017)

## 📝 Licença

ISC
