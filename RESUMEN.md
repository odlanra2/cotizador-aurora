Primer commit:
De acuerdo con la documentación, decido crear el proyecto frontend en Angular debido a que los requerimientos funcionales establecen la necesidad de implementar estrategias de SEO. Angular ofrece soporte nativo y oficial para Server-Side Rendering (SSR) mediante Angular SSR, lo que permite generar el contenido HTML en el servidor antes de enviarlo al navegador. También lo elegí porque me siento cómodo trabajando con este framework.
Partiendo de un esqueleto en arquitectura hexagonal, le pido a la IA que evalúe si esta arquitectura es adecuada para este proyecto. Tras darle el contexto, me recomendó optar por una arquitectura más liviana, como una arquitectura en capas, debido al alcance del proyecto.
Identifico las entidades (usuario, planes, persona y cotización) y las primeras cuatro vistas. Al principio le pido a la IA que las genere, pero como le faltaron archivos, tuve que crearlas yo mismo con ng generate component. Se generan los siguientes componentes: Registro, Datos personas, Planes y Resumen.
Creo un servicio que centraliza el estado global (cotizador-state.service.ts) y copio dentro del proyecto el archivo planes-ejemplo.json.
Le pido a la IA que genere, de acuerdo con el JSON planes-ejemplo.json, las interfaces correspondientes a las entidades de los 4 planes ficticios. Adicionalmente, le pido que genere las otras entidades para agilizar el proceso de creación y las reviso todas para asegurarme de que estén en orden.
Creo un servicio de planes (planes.service.ts) que contiene los métodos para obtener todos los planes, filtrar un plan por ID y también por nivel.
Creo la primera vista con su formulario de registro fijándome en el diseño de la imagen y los colores facilitados. Coloco el header y el footer en el archivo principal y configuro un router encargado de cambiar entre vistas; además, creé un guard para validar si hay un usuario registrado en las variables globales, utilizando Signals para su reactividad.
Le doy contexto a la IA sobre el diseño de las pantallas para generar los estilos y así avanzar más rápido. Reviso que todo quede bien y ajusto manualmente algunos estilos que no quedaron del todo correctos.

Segundo commit:
Se agrega la vista para «Datos personas» y se crea la funcionalidad para «¿Para quién es el plan?». Se crea un archivo de utilidades para validar fechas y calcular la edad, se implementan las validaciones correspondientes y se realiza una suscripción RxJS a valueChanges para aplicar los cambios en cada cobertura.

Tercer commit:
Se completan las vistas de «Planes» y «Resumen». Le doy contexto a la IA para que me ayude a calcular el total mensual y me de opciones. Luego, le doy instrucciones para que separe esta lógica en un archivo dentro de la carpeta domain con el fin de mantenerla dentro de las reglas de negocio, generando así un archivo llamado pricing. Para agilizar el proceso, creo las vistas necesarias y sus validaciones.
Contexto que le di a la IA (planes-ejemplo.json → reglas_de_precio, fuente principal):
• “El precio mensual de cada persona sale de la tarifa de su rango de edad, tomando la columna fumador o no_fumador.”
• “Los rangos incluyen sus dos extremos (edad_min y edad_max). La edad se calcula con la fecha de nacimiento a la fecha de hoy.”
• “En el rango 0-17 la tarifa de fumador es igual a la de no fumador.”
• “El precio mensual total de la solicitud es la suma del precio de cada persona incluida.”

Cuarto commit:
Agrego pruebas automáticas para la función de precios
 Cálculo de edad a una fecha de referencia fija (para que las pruebas sean deterministas).
- Selección correcta de la tarifa según el rango de edad (rangos inclusivos `edad_min` / `edad_max`).
- Uso de la tarifa `fumador` o `no_fumador` según la persona.
- Regla del rango 0-17: la tarifa de fumador es igual a la de no fumador.
- Cálculo del total mensual como suma del precio de cada persona.

### Casos cubiertos (>= 6)
- Edad justo en el borde de rango (17 vs 18 y 25 vs 26).
- Fumador y no fumador en la misma familia.
- Grupo de una sola persona.
- Grupo de varias personas.
- Validación de la regla 0-17 (fumador/no fumador).

Quinto commit:
Se hacen ajuste de estilos 


