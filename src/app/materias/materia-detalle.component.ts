import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { isAndroid } from '@nativescript/core'
import { Materia, MateriasService } from '../materias.service'

@Component({
  standalone: false,
  selector: 'MateriaDetalle',
  templateUrl: './materia-detalle.component.html',
})
export class MateriaDetalleComponent implements OnInit {
  materia: Materia | undefined
  plataforma = ''

  constructor(private route: ActivatedRoute, private materiasService: MateriasService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id'])
    this.materia = this.materiasService.getById(id)

    // Solo se asigna cuando la app corre en Android
    if (isAndroid) {
      this.plataforma = 'Estás viendo esto en Android'
    }
  }
}
