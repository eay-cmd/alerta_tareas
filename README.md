## 📌 Notificador Inteligente de Tareas (Google Sheets → Make.com → Telegram)

Este proyecto implementa una automatización que detecta cambios en una
hoja de Google Sheets, genera un análisis con IA (Google Gemini) y envía
una notificación inteligente al usuario mediante un bot de Telegram.
Previamente, se puede registar las actividades manualmente con Coogle 
Sheets o se puede usar el flujo para registrar la actividad por Telegram.

## 🎯 Objetivo del Proyecto

-   Registrar una actividad mediante el registro de la tarea por Telegram.
-   Analizar el texto escrito y obtener los campos estructiurados para 
    registrarlos en Google Sheets.
-   Monitorear tareas registradas en Google Sheets.
-   Detectar cuando una tarea cambia a estado Asignada. para alertar al usuario
-   Generar un breve análisis o resumen automático usando IA generativa
    (Google Gemini).
-   Enviar un mensaje por bot de Telegram al responsable del seguimiento.

## 🧩 Arquitectura del Flujo

![Diagrama del flujo de registro](./images/crea_registro.png)

![Diagrama del flujo de alerta](./images/actualiza_registro.png)

## 🛠 Tecnologías Utilizadas

  Tecnología            Uso
  --------------------- -------------------------------------------
  Make.com              Orquestación del flujo automatizado
  Google Sheets API     Fuente de datos (actividades)
  Google Gemini AI      Resumen automático y análisis inteligente
  Telegram Bot API      Canal de notificación

  Para que el flujo en Make detecte el cambio en el estado de la actividad, 
  se ha creado un Telegram webhook en Make y se ha usado Google Apps Script
  para invocarlo. 
  Para crear el código ir a la opción Apps Script del menú Extensiones.
  Agregar el código que se encuentra en el archivo codigo.gs.

  ![Pantalla de codificación](./images/Editor_de_codigo.png)

  Dentro de la ventana de Apps Script, agregar un activador (Trigger),
  ir a la barra lateral izquierda y luego, activadores. En el tipo de
  evento, seleccionar "Al editarse", tal cómo se muestra en la imagen 

  ![Crear el trigger](./images/Activador.png)

## 📑 Estructura Recomendada de Google Sheets

  Proyecto   Actividad           Descripción      Fecha de inicio   Fecha culminación   Responsable   Correo     Estado
  -------- -------------------- --------------   ----------------- -------------------  ------------  ---------  --------
  Clientes  Kick off             Reunión inicial  18/02/2025         18/02/2025          Edgard                  Asignada

## 🚀 Ejemplo de Mensaje en Telegram

    📌 Hola Edgard! Tienes una nueva tarea en el proyecto "Clientes" 

    Tarea: Kick off
    Fecha límite: 18/02/2025
    Objetivo: Reunión inicial con el consultor

## 📦 Importar este Flujo

El archivo: "Actividad en el proyecto.blueprint.json" puede ser importado en Make.
