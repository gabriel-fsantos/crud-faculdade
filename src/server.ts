import dotenv from 'dotenv'
import app from './app'
import { connectDatabase } from './config/database'

// Carregar variáveis de ambiente
dotenv.config({ path: '.env' })

const PORT = process.env.PORT || 3000

// Conectar ao banco de dados e iniciar servidor
const startServer = async () => {
  try {
    await connectDatabase()

    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`)
      console.log(`📝 Acesse: http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error)
    process.exit(1)
  }
}

startServer()
