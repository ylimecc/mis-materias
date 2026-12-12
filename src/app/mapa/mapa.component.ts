import { Component } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import type { MapReadyEvent, MarkerTapEvent } from '@nativescript/google-maps'
import { toast } from '../toast'

@Component({
  standalone: false,
  selector: 'Mapa',
  templateUrl: './mapa.component.html',
})
export class MapaComponent {
  // Ciudad Universitaria, UNAH (Tegucigalpa)
  lat = 14.0846
  lng = -87.1631

  onReady(event: MapReadyEvent): void {
    event.map.addMarker({
      position: { lat: this.lat, lng: this.lng },
      title: 'UNAH - Ciudad Universitaria',
      snippet: 'Aquí curso mis materias presenciales',
    })
  }

  onMarkerTap(event: MarkerTapEvent): void {
    toast(event.marker.title)
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
