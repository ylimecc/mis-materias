# Mis materias

Proyecto de los módulos 1 y 2 del curso "Desarrollo de Aplicaciones Mobile Multiplataforma con NativeScript, Angular y Redux" (Coursera, Universidad Austral).

La app parte del template `@nativescript/template-drawer-navigation-ng` y le agrega una sección "Materias" en el menú lateral. Muestra las cuatro materias que llevo este periodo en la UNAH y, al tocar una, abre su detalle.

Versiones: NativeScript 9.1 y Angular 22.

## Dónde está cada punto de la consigna

| # | Punto | Archivo |
|---|---|---|
| 1 | Basado en el template con enrutador modular | `src/app/app-routing.module.ts` (`loadChildren` por módulo) |
| 2 | Dos componentes nuevos | `src/app/materias/materias.component.ts` (lista) y `materia-detalle.component.ts` (detalle) |
| 3 | Módulo de funcionalidad nuevo | `src/app/materias/materias.module.ts` |
| 4 | Submódulo de ruteo propio | `src/app/materias/materias-routing.module.ts` (`forChild`, rutas `''` y `detalle/:id`) |
| 5 | Integrado al side drawer | Ítem "Materias" en `src/app/app.component.html` |
| 6 | Service global con inyección de dependencias | `src/app/materias.service.ts` (`providedIn: 'root'`), inyectado en los dos componentes |
| 7 | Vista de listado | `src/app/materias/materias.component.html` (en el módulo 2 pasó de `*ngFor` a `ListView`) |
| 8 | CSS distinto para Android e iOS | `materias.component.android.css` y `materias.component.ios.css` |
| 9 | Ícono propio en App_Resources | `App_Resources/Android/src/main/res/drawable-*/ic_materia.png`, usado como `res://ic_materia` |
| 10 | Variable asignada solo en Android | `materia-detalle.component.ts`, dentro de `if (isAndroid)` |

## Módulo 2: dónde está cada punto

| # | Punto | Dónde |
|---|---|---|
| 1 | Página de búsqueda con `ListView` y plantilla anidada con `FlexboxLayout` | `src/app/search/search.component.html` |
| 2 | Navegación listado → detalle con `RouterExtensions.navigate` | `verDetalle()` en `src/app/materias/materias.component.ts` (evento `itemTap` del `ListView`) |
| 3 | Pull to refresh (plugin `@nativescript-community/ui-pulltorefresh`) que agrega materias aleatorias | `<PullToRefresh>` en `materias.component.html`, `refrescar()` en el componente y `agregarAleatoria()` en `materias.service.ts` |
| 4 | Diálogo `action` que modifica un atributo del objeto | Ícono de etiqueta en cada materia → `cambiarModalidad()` cambia `materia.modalidad` |
| 5 | Toast | `src/app/toast.ts` (Toast nativo de Android), usado al refrescar, cambiar modalidad y marcar favorita |
| 6 | Two way binding `[()]` | `[(ngModel)]="texto"` en el buscador de `search.component.html` |
| 7 | Validador personalizado con directiva Angular | `src/app/search/min-len.directive.ts` (`minLen="3"`, registrado con `NG_VALIDATORS`) |
| 8 | Detección de gestos | `(longPress)` en el ícono de estrella de cada materia |
| 9 | Animación en un ícono | `toggleFavorita()`: la estrella rota 360°, crece y cambia de color |
| 10 | Splash screen personalizado para Android | `App_Resources/Android/src/main/res/drawable-nodpi/splash_screen.xml` (fondo verde claro `splash_fondo` + ícono `ic_materia`) y `values-v31/styles.xml` para el splash de Android 12+ |

## Capturas del módulo 1 (emulador Android)

| Menú lateral | Lista | Detalle |
|---|---|---|
| ![Menú](capturas/1-menu-lateral.png) | ![Lista](capturas/2-lista-materias.png) | ![Detalle](capturas/3-detalle.png) |

El CSS de iOS no está probado en un dispositivo porque desarrollé en Windows.

## Capturas del módulo 2 (emulador Android 14)

| Splash | Pull to refresh + toast | Diálogo action |
|---|---|---|
| ![Splash](capturas/4-splash.png) | ![Pull to refresh](capturas/5-pull-to-refresh.png) | ![Action](capturas/6-dialogo-action.png) |

| Long press + animación | Validador personalizado | Búsqueda con Flexbox |
|---|---|---|
| ![Favorita](capturas/7-favorita-long-press.png) | ![Validador](capturas/8-validador.png) | ![Búsqueda](capturas/9-busqueda-flexbox.png) |

## Cómo correrlo

```
npm install
ns run android
```

Para escribir parte del código usé Claude (IA) como asistente.
