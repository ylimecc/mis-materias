# Mis materias

Proyecto del módulo 1 del curso "Desarrollo de Aplicaciones Mobile Multiplataforma con NativeScript, Angular y Redux" (Coursera, Universidad Austral).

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
| 7 | Vista con `*ngFor` | `src/app/materias/materias.component.html` |
| 8 | CSS distinto para Android e iOS | `materias.component.android.css` y `materias.component.ios.css` |
| 9 | Ícono propio en App_Resources | `App_Resources/Android/src/main/res/drawable-*/ic_materia.png`, usado como `res://ic_materia` |
| 10 | Variable asignada solo en Android | `materia-detalle.component.ts`, dentro de `if (isAndroid)` |

## Capturas (emulador Android)

| Menú lateral | Lista | Detalle |
|---|---|---|
| ![Menú](capturas/1-menu-lateral.png) | ![Lista](capturas/2-lista-materias.png) | ![Detalle](capturas/3-detalle.png) |

El CSS de iOS no está probado en un dispositivo porque desarrollé en Windows.

## Cómo correrlo

```
npm install
ns run android
```

Para escribir parte del código usé Claude (IA) como asistente.
