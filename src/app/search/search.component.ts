import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { Materia, MateriasService } from '../materias.service'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
  styles: [
    '.error { color: #c62828; font-size: 13; margin-bottom: 5; }',
    '.resultado { padding: 10; border-bottom-width: 1; border-bottom-color: #e0e0e0; }',
    '.resultado-nombre { font-weight: bold; }',
  ],
})
export class SearchComponent implements OnInit {
  texto = ''
  resultados: Materia[] = []

  constructor(private materiasService: MateriasService) {}

  ngOnInit(): void {
    this.resultados = this.materiasService.buscar('')
  }

  // Solo filtra cuando el validador personalizado lo permite
  filtrar(valido: boolean): void {
    this.resultados = this.materiasService.buscar(valido ? this.texto : '')
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
