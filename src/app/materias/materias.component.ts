import { Component, ElementRef, OnInit, ViewChild } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Color, Dialogs, GestureEventData, ItemEventData, ListView, ObservableArray, View } from '@nativescript/core'
import { RouterExtensions } from '@nativescript/angular'
import { PullToRefresh } from '@nativescript-community/ui-pulltorefresh'
import { Materia, MateriasService, MODALIDADES } from '../materias.service'
import { toast } from '../toast'

@Component({
  standalone: false,
  selector: 'Materias',
  templateUrl: './materias.component.html',
  styleUrls: ['./materias.component.css'],
})
export class MateriasComponent implements OnInit {
  // ObservableArray: el ListView se entera solo de cada elemento agregado
  materias = new ObservableArray<Materia>()
  @ViewChild('lista') lista: ElementRef<ListView>

  // Angular inyecta el service aquí (inyección de dependencias)
  constructor(
    private materiasService: MateriasService,
    private routerExtensions: RouterExtensions,
  ) {}

  ngOnInit(): void {
    this.materias.push(...this.materiasService.getAll())
  }

  // Navegación listado -> detalle con RouterExtensions.navigate
  verDetalle(args: ItemEventData): void {
    const materia = this.materias.getItem(args.index)
    this.routerExtensions.navigate(['/materias/detalle', materia.id])
  }

  refrescar(args): void {
    const pull = <PullToRefresh>args.object
    setTimeout(() => {
      const nueva = this.materiasService.agregarAleatoria()
      this.materias.unshift(nueva)
      pull.refreshing = false
      toast('Nueva materia: ' + nueva.nombre)
    }, 1000)
  }

  cambiarModalidad(materia: Materia): void {
    Dialogs.action({
      title: 'Modalidad de ' + materia.nombre,
      cancelButtonText: 'Cancelar',
      actions: MODALIDADES,
    }).then((opcion) => {
      if (MODALIDADES.includes(opcion)) {
        materia.modalidad = opcion // modifica el atributo del objeto
        this.lista.nativeElement.refresh()
        toast('Modalidad cambiada a ' + opcion)
      }
    })
  }

  toggleFavorita(args: GestureEventData, materia: Materia): void {
    materia.favorita = !materia.favorita
    const icono = <View>args.object
    icono
      .animate({
        rotate: 360,
        scale: { x: 1.5, y: 1.5 },
        color: new Color(materia.favorita ? '#f9a825' : '#9e9e9e'),
        duration: 600,
      })
      .then(() => icono.animate({ scale: { x: 1, y: 1 }, duration: 200 }))
      .then(() => (icono.rotate = 0))
    toast(materia.favorita ? 'Agregada a favoritas' : 'Quitada de favoritas')
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
