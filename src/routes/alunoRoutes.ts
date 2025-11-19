import { Router } from 'express'
import {
  criarAluno,
  listarAlunos,
  buscarAlunoPorId,
  atualizarAluno,
  deletarAluno,
} from '../controllers/alunoController'

const router = Router()

// Rotas CRUD
router.post('/alunos', criarAluno) // Criar aluno
router.get('/alunos', listarAlunos) // Listar todos os alunos
router.get('/alunos/:id', buscarAlunoPorId) // Buscar aluno por ID
router.put('/alunos/:id', atualizarAluno) // Atualizar aluno
router.delete('/alunos/:id', deletarAluno) // Deletar aluno

export default router
