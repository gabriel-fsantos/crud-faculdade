import express, { Application, Request, Response } from 'express'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import alunoRoutes from './routes/alunoRoutes'
import swaggerSpecs from './config/swagger'

const app: Application = express()

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs))

// Rota de teste
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: '🎓 API CRUD de Alunos',
    version: '1.0.0',
    endpoints: {
      'POST /api/alunos': 'Criar novo aluno',
      'GET /api/alunos': 'Listar todos os alunos',
      'GET /api/alunos/:id': 'Buscar aluno por ID',
      'PUT /api/alunos/:id': 'Atualizar aluno',
      'DELETE /api/alunos/:id': 'Deletar aluno',
    },
  })
})

// Rotas da API
app.use('/api', alunoRoutes)

// Rota 404
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Rota não encontrada',
  })
})

export default app
