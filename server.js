import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 8080

app.use(express.json())
app.use(express.static(__dirname))

// POVINNÉ PRO DECAP LOCAL BACKEND
app.post('/api/:path(*)', (req, res) => {
  res.json({ ok: true })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`RUNNING: http://192.168.8.30:${PORT}`)
})
