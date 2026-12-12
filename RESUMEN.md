Primer commit:
De acuerdo con la documentacion decido crear el proyecto  front en angular debido a que los requerimientos funcionales establecen la necesidad de implementar estrategias de SEO Angular ofrece soporte nativo y oficial para Server-Side Rendering (SSR) mediante Angular SSR, lo que permite generar el contenido HTML en el servidor antes de enviarlo al navegador. Tambien porque me siento comodo trabajando en este framework.

Teniendo un esqueleto en arquitectura hexagonal, pido a la IA que recomiende si esta arqutectura es adecuada para este proyecto dandole un contexto con lo  que me recomendó crear una arquitectura mas liviana como en capa por el alcanse del proyecto


Identifico las entidades como usuario, planes, persona y cotizacion   y las primeras cuatro vista al principio le pido a la IA que los genere pero le falto archivos asi que tuve que crearlos yo mismo con ng generate component, se generan los siguientes:
Registro, Datos personas, Planes y Resumen

Creo  servicio que centraliza el estado global cotizador-state.service.ts
Copio dentro del proyecto el json planes-ejemplo.json 

Le pido a la IA que me genere de acuerdo  json planes-ejemplo.json las interfaces que son las entidades de  planes de los 4 planes ficticios, adicional le pido que genere las otras entidades para agilizar el proceso de crecion de todas estas interfaces las reviso para que todo este en orden  

Creo un servicio de planes planes.service.ts que contine los metodos obtener todos los planes, plan por id y tambien por nivel para poder filtrarlos

Creo la primera vista con su formulario de registro fijandome del diseño de la imagen y los colores facilitados , coloco el header y footer en el archivo principal y creo un router que es el encargado de cambiar cada vista ademas le cree un guard para validar si hay un usuario registrado en las variables globales con signal para su reactividad

Le doy contexto a la IA sobre el diseño de las pantallas para generar los estilos y asi poder avanzar mas rapido reviso que todo este bien algunos no se ajustaron bien y los ajusto.


Segundo commit:
Se agrega vista para datos , se crea funcionalidad para ¿Para quién es el plan? se crea  archivo utilidades para validar fechas y calcular edad, se crean validaciones correspondientes, se hace una una suscripción RxJS a valueChanges para que pueda hacer los cambios a cada cobertura
