import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { RouterExtensions } from '@nativescript/angular'
import { Materia, MateriasService } from '../materias.service'

@Component({
  standalone: false,
  selector: 'Materias',
  templateUrl: './materias.component.html',
  styleUrls: ['./materias.component.css'],
})
export class MateriasComponent implements OnInit {
  materias: Materia[] = []

  // Angular inyecta el service aquí (inyección de dependencias)
  constructor(
    private materiasService: MateriasService,
    private routerExtensions: RouterExtensions,
  ) {}

  verDetalle(id: number): void {
    this.routerExtensions.navigate(['/materias/detalle', id])
  }

  ngOnInit(): void {
    this.materias = this.materiasService.getAll()
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
