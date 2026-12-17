# Bitácora del proyecto

## 17 de diciembre de 2026 — Perfil con JavaScript

### Qué se agregó

- Se enlazó `mi-perfil/js/main.js` desde `mi-perfil/index.html` con el atributo `defer`.
- Se modelaron los datos del perfil con `const` y `let`: nombre, rol, ciudad, años de práctica, disponibilidad, correo, GitHub, frase y sitio web.
- Se imprimió una tabla con cada dato y su tipo usando `typeof`.
- Se asignó `null` a `sitioWeb` para indicar intencionalmente que aún no hay un sitio web definido. A diferencia de `undefined`, `null` expresa esa ausencia de forma explícita.
- Se creó e imprimió una tarjeta multilínea con un único template literal.

### Cómo se probó

Desde la carpeta `mi-primera-web`, se ejecutó:

```bash
node --check mi-perfil/js/main.js
node mi-perfil/js/main.js
```

La primera instrucción verificó la sintaxis. La segunda mostró en la terminal la tabla de tipos, la explicación de `null` y la tarjeta. También se puede abrir `mi-perfil/index.html` en el navegador y revisar la pestaña **Consola** de las herramientas de desarrollador.

### Evidencia

![Consola con la tabla de tipos y la tarjeta de presentación](img/captura/prueba.png)