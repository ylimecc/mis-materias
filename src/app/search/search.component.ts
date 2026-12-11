import { ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, ListView } from '@nativescript/core'
import { Materia } from '../materias.service'
import { MateriasApiService } from '../materias-api.service'
import { FavoritosService } from '../favoritos.service'
import { toast } from '../toast'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
  styles: [
    '.error { color: #c62828; font-size: 13; margin-bottom: 5; }',
    '.info { color: #616161; font-size: 13; margin: 5 0; }',
    '.resultado { padding: 10; border-bottom-width: 1; border-bottom-color: #e0e0e0; }',
    '.resultado-nombre { font-weight: bold; }',
    '.favorito { font-size: 22; color: #9e9e9e; padding: 0 8; }',
    '.favorito.activo { color: #e53935; }',
  ],
})
export class SearchComponent implements OnInit {
  texto = ''
  resultados: Materia[] = []
  favIds = new Set<number>()
  estado = ''
  @ViewChild('lista') lista: ElementRef<ListView>

  constructor(
    private api: MateriasApiService,
    private favoritos: FavoritosService,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.favIds = new Set(this.favoritos.getAll().map((m) => m.id))
    this.buscar(true)
  }

  // Consulta la API de Express (por medio del service) con el texto como filtro
  buscar(valido: boolean): void {
    if (!valido) return
    this.estado = 'Buscando...'
    this.api.buscar(this.texto.trim()).subscribe({
      next: (materias) => {
        this.resultados = materias
        this.estado = `${materias.length} resultado(s) desde la API`
        // la respuesta HTTP llega fuera de la detección de cambios de Angular
        this.cd.detectChanges()
      },
      error: () => {
        this.resultados = []
        this.estado = 'No se pudo conectar con la API. ¿Está corriendo el servidor?'
        toast('Error al conectar con la API')
        this.cd.detectChanges()
      },
    })
  }

  toggleFavorito(materia: Materia): void {
    const quedoFavorita = this.favoritos.toggle(materia)
    quedoFavorita ? this.favIds.add(materia.id) : this.favIds.delete(materia.id)
    this.lista.nativeElement.refresh()
    toast(quedoFavorita ? 'Guardada en favoritos' : 'Quitada de favoritos')
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
