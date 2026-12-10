import { Injectable } from '@angular/core'

export interface Materia {
  id: number
  nombre: string
  hora: string
  modalidad: string
}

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
}
