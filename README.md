# Mis materias

Proyecto de los módulos 1, 2 y 3 del curso "Desarrollo de Aplicaciones Mobile Multiplataforma con NativeScript, Angular y Redux" (Coursera, Universidad Austral).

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

## Módulo 3: dónde está cada punto

| # | Punto | Dónde |
|---|---|---|
| 1 | App Express con un webservice GET que filtra por querystring | `server/index.js`: `GET /materias?q=texto` |
| 2 | Listado con formulario de búsqueda (caja de texto y botón) que filtra | `src/app/search/search.component.html` (TextField + botón "Buscar") |
| 3 | Variable de configuración con la URL de ngrok | `src/app/config.ts` (`apiUrl`) |
| 4 | Service de Angular que hace la petición HTTP | `src/app/materias-api.service.ts` (`HttpClient`), el componente solo lo llama |
| 5 | Settings que lee el nombre de usuario de forma persistente | `src/app/settings/settings.component.ts` (`ApplicationSettings.getString('usuario')`) |
| 6 | Pantalla para editar el nombre y persistirlo | `src/app/settings/edit-user.component.ts` (`ApplicationSettings.setString`) |
| 7 | Ícono para guardar como favorito en el listado de búsqueda | Corazón en cada resultado → `FavoritosService.toggle()` (guardado en `ApplicationSettings`) |
| 8 | Favoritos listados en la sección "Favoritos" | `src/app/featured/featured.component.*` |
| 9 | Botón "Leer ahora" que despacha una action de Redux | `leerAhora()` en `featured.component.ts` → `store.dispatch(leerAhora(...))`; action y reducer en `src/app/leidos.store.ts` (NgRx) |
| 10 | En la pantalla principal, lista reactiva con `select` del store | `src/app/home/home.component.ts`: `store.select(selectLeidos)` + `async` pipe |

## Módulo 4: dónde está cada punto

| # | Punto | Dónde |
|---|---|---|
| 1 | Token de Firebase con mis propias llaves, para mandar notificaciones desde la consola | `src/app/notificaciones.ts` (`firebase().messaging().getToken()`), llaves en `App_Resources/Android/google-services.json` (proyecto `mis-materias-8712b`). El token sale en el log y en **Ajustes** |
| 2 | Toast cuando llega cada notificación | `messaging.onMessage(...)` → `toast(titulo: texto)` en `src/app/notificaciones.ts` |
| 3 | social-share de texto | `compartirTexto()` en `src/app/browse/browse.component.ts` (sección **Cámara**) |
| 4 | social-share de imagen | `compartirLogo()` en `browse.component.ts` (`shareImage`) |
| 5 | Plugin de cámara que toma fotos | `tomarFoto()` en `browse.component.ts` (`@nativescript/camera`) |
| 6 | La foto de la cámara se puede compartir | `compartirFoto()` en `browse.component.ts` |
| 7 | Plugin de Google Maps configurado con mi cuenta | `@nativescript/google-maps`; API key en `App_Resources/Android/src/main/res/values/google_maps.xml` (restringida a esta app y a Maps SDK for Android) y `AndroidManifest.xml` |
| 8 | Marcador en el mapa | `onReady()` en `src/app/mapa/mapa.component.ts` (UNAH, Ciudad Universitaria) |
| 9 | Suite de Jasmine para un reducer de Redux | `tests/leidos.reducer.spec.ts` (5 pruebas de `leidosReducer`) |
| 10 | Karma JUnit Reporter con archivo de salida | `karma.conf.js` → `reports/junit/resultados.xml`. Se corre con `npm run test:unit` |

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

## Capturas del módulo 3 (emulador Android 14)

| Búsqueda desde la API | Filtro "dat" + favorito | Favoritos con "Leer ahora" |
|---|---|---|
| ![API](capturas/10-busqueda-api.png) | ![Filtro](capturas/11-filtro-favorito.png) | ![Favoritos](capturas/12-favoritos-leer-ahora.png) |

| Inicio (store de Redux) | Editar usuario | Ajustes |
|---|---|---|
| ![Inicio](capturas/13-inicio-redux.png) | ![Editar](capturas/14-editar-usuario.png) | ![Ajustes](capturas/15-ajustes.png) |

## Capturas del módulo 4 (emulador Android 14 con Google APIs)

| Cámara y compartir | Compartir texto | Foto tomada |
|---|---|---|
| ![Cámara](capturas/16-camara-compartir.png) | ![Texto](capturas/17-compartir-texto.png) | ![Foto](capturas/18-foto-camara.png) |

| Compartir la foto | Token de Firebase | Mapa con marcador | Toast de notificación |
|---|---|---|---|
| ![Compartir foto](capturas/19-compartir-foto.png) | ![Token](capturas/20-token-firebase.png) | ![Mapa](capturas/21-mapa-marcador.png) | ![Toast](capturas/22-toast-notificacion.png) |

Pruebas: `npm run test:unit` corre las 5 pruebas en Chrome headless (5/5 pasan) y escribe `reports/junit/resultados.xml`.

## Cómo correrlo

1. Levanta la API:

```
cd server
npm install
npm start
```

2. Opcional, con ngrok: corre `ngrok http 3000` y pega la URL que te da en `src/app/config.ts`. En el emulador de Android no hace falta: `http://10.0.2.2:3000` ya apunta a tu PC.

3. En otra terminal, en la raíz del proyecto:

```
npm install
ns run android
```

Para escribir parte del código usé Claude (IA) como asistente.
