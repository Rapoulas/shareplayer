import express from 'express'
import cors from 'cors'
import { createServer } from 'http'
import { Server } from 'socket.io'


const app = express()
app.use(cors())

const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {origin: 'http://localhost:5173', methods: ['GET', 'POST']}
})

const PORT = 3000

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})

interface RoomState { 
  isPlaying: boolean 
  currentTime: number 
  startedAt: number 
  trackUrl: string 
}

const rooms = new Map<string, RoomState[]>()