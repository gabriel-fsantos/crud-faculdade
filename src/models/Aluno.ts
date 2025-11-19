import mongoose, { Document, Schema } from 'mongoose'

export interface IAluno extends Document {
  nome: string
  email: string
  idade: number
  curso: string
  matricula: string
  createdAt?: Date
  updatedAt?: Date
}

const AlunoSchema: Schema = new Schema(
  {
    nome: {
      type: String,
      required: [true, 'Nome é obrigatório'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email é obrigatório'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    idade: {
      type: Number,
      required: [true, 'Idade é obrigatória'],
      min: [1, 'Idade deve ser maior que 0'],
    },
    curso: {
      type: String,
      required: [true, 'Curso é obrigatório'],
      trim: true,
    },
    matricula: {
      type: String,
      required: [true, 'Matrícula é obrigatória'],
      unique: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.model<IAluno>('Aluno', AlunoSchema)
