import swaggerJsdoc from 'swagger-jsdoc'

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API CRUD de Alunos',
      version: '1.0.0',
      description: 'Documentação da API para gerenciamento de alunos',
      contact: {
        name: 'Suporte API',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Servidor de Desenvolvimento',
      },
    ],
    components: {
      schemas: {
        Aluno: {
          type: 'object',
          required: ['nome', 'email', 'idade', 'curso', 'matricula'],
          properties: {
            id: {
              type: 'string',
              description: 'ID gerado automaticamente pelo MongoDB',
            },
            nome: {
              type: 'string',
              description: 'Nome completo do aluno',
            },
            email: {
              type: 'string',
              description: 'Endereço de email do aluno',
            },
            idade: {
              type: 'number',
              description: 'Idade do aluno',
            },
            curso: {
              type: 'string',
              description: 'Curso matriculado',
            },
            matricula: {
              type: 'string',
              description: 'Número da matrícula',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data de criação do registro',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Data da última atualização',
            },
          },
          example: {
            nome: 'João da Silva',
            email: 'joao.silva@exemplo.com',
            idade: 22,
            curso: 'Engenharia de Software',
            matricula: '20231001',
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.ts'], // Arquivos contendo anotações
}

const specs = swaggerJsdoc(options)

export default specs

