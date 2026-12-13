# Análisis del requerimiento

## Qué entendí

Construir un cotizador de planes médicos **solo frontend** para Aurora Salud (agencia que vende los planes de Caribe Salud). El visitante crea un usuario simulado, indica para quién cotiza (él, pareja o familia), ingresa fecha de nacimiento y condición de fumador por persona, ve los 4 planes con el precio mensual calculado para su grupo, filtra por nivel, compara al menos 2 y termina en un resumen con su nombre. Debe verse como las pantallas de referencia en móvil y escritorio, cumplir la guía de marca, ser usable con teclado,  tener SEO básico. No hay servidor, base de datos ni CRM: el registro y los datos se simulan en el navegador. Fecha de nacimiento, condición de fumador y contraseña no deben ir en la URL ni en la consola; la contraseña no se guarda ni se muestra.

## Supuestos

- Una sola aseguradora y tarifas fijas tomadas de `planes-ejemplo.json`; esta fase no incluye administración de planes.
- Registro simulado en memoria: no hay autenticación real ni persistencia; al recargar se pierde la sesión.
- La edad se calcula a la fecha actual y los rangos incluyen ambos extremos. En 0–17 años la tarifa de fumador es igual a la de no fumador (regla del JSON).
- "Solo para mí" = 1 persona; "con mi pareja" = 2; "con mi familia" = 2 o más. El total es la suma del precio de cada persona.
- Precios en USD, mensuales y **estimados**: un asesor confirma el precio final.
- El cotizador se insertará en el sitio WordPress existente (no lo reemplaza). Zoho CRM y Google Ads quedan fuera de esta entrega.
- No se usan datos reales ni cookies de analítica en esta fase.
- Español neutro con tuteo, según la guía de marca.

## Preguntas al cliente

Cuando alguien termina la cotización, ¿qué debe pasar: un asesor lo contacta, se le envía el resumen por correo, o las dos cosas?

Ustedes quieren cambiar planes y precios sin un programador. ¿Dónde los editarían: en el mismo WordPress, en un panel aparte o nos pasan un archivo cuando cambien?

En “con mi familia”, ¿cuántas personas se pueden incluir como máximo y hasta qué edad se considera dependiente?


¿El registro es obligatorio antes de cotizar o la persona puede cotizar primero y crear la cuenta al final?
