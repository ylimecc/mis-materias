// API del módulo 3: expone las materias por GET y filtra con ?q= en el querystring
const express = require('express')

const app = express()
const PUERTO = 3000

const materias = [
  { id: 1, nombre: 'Políticas Públicas y Gobierno de TI', hora: '10:00', modalidad: 'Virtual' },
  { id: 2, nombre: 'Creatividad e Innovación Empresarial', hora: '17:00', modalidad: 'Teledocencia' },
  { id: 3, nombre: 'Arquitectura de Software II', hora: '18:00', modalidad: 'Teledocencia' },
  { id: 4, nombre: 'Tendencias Tecnológicas', hora: '18:00', modalidad: 'Virtual' },
  { id: 5, nombre: 'Bases de Datos Avanzadas', hora: '08:00', modalidad: 'Presencial' },
  { id: 6, nombre: 'Inteligencia Artificial', hora: '14:00', modalidad: 'Virtual' },
  { id: 7, nombre: 'Seguridad Informática', hora: '16:00', modalidad: 'Presencial' },
  { id: 8, nombre: 'Gestión de Proyectos de Software', hora: '19:00', modalidad: 'Teledocencia' },
  { id: 9, nombre: 'Redes de Computadoras', hora: '09:00', modalidad: 'Presencial' },
  { id: 10, nombre: 'Ética Profesional', hora: '11:00', modalidad: 'Virtual' },
]

// GET /materias?q=texto  -> materias cuyo nombre contiene "texto" (sin distinguir mayúsculas)
app.get('/materias', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase()
  const resultado = materias.filter((m) => m.nombre.toLowerCase().includes(q))
  console.log(`GET /materias?q=${q} -> ${resultado.length} resultados`)
  res.json(resultado)
})

app.listen(PUERTO, () => console.log(`API escuchando en http://localhost:${PUERTO}`))
