import { Request, Response } from 'express'
import Aluno from '../models/Aluno'

// Criar um novo aluno
export const criarAluno = async (req: Request, res: Response): Promise<void> => {
  try {
    const aluno = new Aluno(req.body)
    await aluno.save()
    res.status(201).json({
      success: true,
      message: 'Aluno criado com sucesso!',
      data: aluno,
    })
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: 'Erro ao criar aluno',
      error: error.message,
    })
  }
}

// Listar todos os alunos
export const listarAlunos = async (req: Request, res: Response): Promise<void> => {
  try {
    const alunos = await Aluno.find().sort({ createdAt: -1 })
    res.status(200).json({
      success: true,
      count: alunos.length,
      data: alunos,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Erro ao listar alunos',
      error: error.message,
    })
  }
}

// Buscar aluno por ID
export const buscarAlunoPorId = async (req: Request, res: Response): Promise<void> => {
  try {
    const aluno = await Aluno.findById(req.params.id)

    if (!aluno) {
      res.status(404).json({
        success: false,
        message: 'Aluno não encontrado',
      })
      return
    }

    res.status(200).json({
      success: true,
      data: aluno,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Erro ao buscar aluno',
      error: error.message,
    })
  }
}

// Atualizar aluno
export const atualizarAluno = async (req: Request, res: Response): Promise<void> => {
  try {
    const aluno = await Aluno.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })

    if (!aluno) {
      res.status(404).json({
        success: false,
        message: 'Aluno não encontrado',
      })
      return
    }

    res.status(200).json({
      success: true,
      message: 'Aluno atualizado com sucesso!',
      data: aluno,
    })
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: 'Erro ao atualizar aluno',
      error: error.message,
    })
  }
}

// Deletar aluno
export const deletarAluno = async (req: Request, res: Response): Promise<void> => {
  try {
    const aluno = await Aluno.findByIdAndDelete(req.params.id)

    if (!aluno) {
      res.status(404).json({
        success: false,
        message: 'Aluno não encontrado',
      })
      return
    }

    res.status(200).json({
      success: true,
      message: 'Aluno deletado com sucesso!',
      data: aluno,
    })
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Erro ao deletar aluno',
      error: error.message,
    })
  }
}
