import { Injectable } from '@angular/core'

export interface Materia {
  id: number
  nombre: string
  hora: string
  modalidad: string
  favorita?: boolean
}

export const MODALIDADES = ['Virtual', 'Teledocencia', 'Presencial']

// Materias de ejemplo para simular datos nuevos en el "pull to refresh"
const NUEVAS = [
  'Bases de Datos Avanzadas',
  'Ética Profesional',
  'Inteligencia Artificial',
  'Seguridad Informática',
  'Gestión de Proyectos',
  'Redes de Computadoras',
]

// providedIn: 'root' = una sola instancia para toda la app (inyección global)
@Injectable({ providedIn: 'root' })
export class MateriasService {
  private materias: Materia[] = [
    { id: 1, nombre: 'Políticas Públicas y Gobierno de TI', hora: '10:00', modalidad: 'Virtual' },
    { id: 2, nombre: 'Creatividad e Innovación Empresarial', hora: '17:00', modalidad: 'Teledocencia' },
    { id: 3, nombre: 'Arquitectura de Software II', hora: '18:00', modalidad: 'Teledocencia' },
    { id: 4, nombre: 'Tendencias Tecnológicas', hora: '18:00', modalidad: 'Virtual' },
  ]

  getAll(): Materia[] {
    return this.materias
  }

  getById(id: number): Materia | undefined {
    return this.materias.find((m) => m.id === id)
  }

  buscar(texto: string): Materia[] {
    const t = texto.trim().toLowerCase()
    return this.materias.filter((m) => m.nombre.toLowerCase().includes(t))
  }

  // Agrega una materia aleatoria (se usa en el pull to refresh)
  agregarAleatoria(): Materia {
    const id = Math.max(...this.materias.map((m) => m.id)) + 1
    const materia: Materia = {
      id,
      nombre: NUEVAS[Math.floor(Math.random() * NUEVAS.length)] + ' ' + id,
      hora: `${8 + Math.floor(Math.random() * 12)}:00`,
      modalidad: MODALIDADES[Math.floor(Math.random() * MODALIDADES.length)],
    }
    this.materias.unshift(materia)
    return materia
  }
}
