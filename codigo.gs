// =================================================================
// SCRIPT DE GOOGLE APPS PARA DISPARAR UN WEBHOOK EN MAKE (INTEGROMAT)
// CUANDO SE EDITA LA COLUMNA "H" (Estado).
// =================================================================

// ⚠️ ATENCIÓN: DEBES REEMPLAZAR EL VALOR DEL WEBOOK_URL_HERE
// CON LA URL REAL QUE TE PROPORCIONÓ MAKE.
const WEBHOOK_URL = "INDICA_TU_WEBHOOK_AQUI";

// Define el nombre de la columna que quieres monitorear.
// La columna H es la columna número 8 (A=1, B=2, ..., H=8).
const COLUMN_TO_WATCH = 8; // Corresponde a la columna 'H'
const SHEET_NAME_TO_WATCH = "Hoja 1"; // Cambia esto si tu hoja tiene otro nombre

/**
 * Función que se ejecuta automáticamente cada vez que se edita CUALQUIER celda
 * en la hoja de cálculo.
 * @param {GoogleAppsScript.Events.SheetsOnEdit} e Evento de edición.
 */
function onEdit(e) {
  // Solo continuar si el evento 'e' está definido.
  if (!e) return;

  const range = e.range;
  const sheet = range.getSheet();
  
  const sheetName = sheet.getName();
  const editedColumn = range.getColumn();

  // 1. **Filtro de Hoja:** Verifica que la edición ocurrió en la hoja correcta.
  if (sheetName !== SHEET_NAME_TO_WATCH) {
    console.log(`Edit ignored: Not on sheet "${SHEET_NAME_TO_WATCH}".`);
    return;
  }

  // 2. **Filtro de Columna:** Verifica que la edición ocurrió en la columna H (Estado).
  if (editedColumn !== COLUMN_TO_WATCH) {
    console.log(`Edit ignored: Not in column H. Edited column: ${editedColumn}`);
    return;
  }
  
  // 3. **Obtener el valor y la fila actualizada.**
  const row = range.getRow();
  const newValue = e.value; // El nuevo valor de la celda.
  const oldValue = e.oldValue; // El valor anterior de la celda.

  // Opcional: Ignorar ediciones en la fila de encabezado (asumiendo que es la fila 1).
  if (row === 1) {
    console.log("Edit ignored: Header row edited.");
    return;
  }
  
  // *** EXTRACCIÓN DE TODOS LOS VALORES DE LA FILA COMPLETA ***
  // Obtenemos todos los valores de la fila editada, desde la columna A (1) 
  // hasta la última columna usada. Esto devuelve un array 1D.
  const fullRowData = sheet.getRange(row, 1, 1, sheet.getLastColumn()).getValues()[0];

  
  // =================================================================================
  // === NUEVA LÓGICA: CONVERTIR LOS DATOS DE LA FILA EN UN MAPA (OBJETO) CON CLAVES DE ENCABEZADO ===
  // =================================================================================
  
  // 1. Obtener los valores de la fila de encabezado (asumiendo Fila 1)
  const headerValues = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

  // 2. Crear el objeto (mapa) a partir de los encabezados y los datos de la fila
  const fullRowMap = {};
  
  // Usamos Math.min para asegurar que iteramos solo sobre las columnas que tienen datos en AMBAS filas.
  const numColumns = Math.min(headerValues.length, fullRowData.length);
  
  for (let i = 0; i < numColumns; i++) {
    const header = headerValues[i];
    const data = fullRowData[i];
    
    // Si el encabezado no está vacío, lo usamos como clave, eliminando espacios iniciales/finales.
    if (header && String(header).trim() !== "") {
      // Usamos String().trim() para limpiar espacios en el encabezado
      fullRowMap[String(header).trim()] = data;
    }
  }


  // 4. **Preparar el Payload (Cuerpo de la Petición) para Make.**
  // Enviamos información clave a Make para que pueda procesarla.
  const payload = {
    // Información básica de la hoja
    spreadsheetId: e.source.getId(),
    sheetName: sheetName,
    
    // Información del cambio
    rangeA1: range.getA1Notation(), // Notación de la celda editada (e.g., "H5")
    rowNumber: row,
    columnNumber: editedColumn,
    
    // Los valores de interés
    newValue: newValue || "", // Nuevo valor (si se borra, será null/vacío)
    oldValue: oldValue || "", // Valor anterior
    
    // ESTA PROPIEDAD CONTIENE TODOS LOS VALORES DE LA FILA COMPLETA COMO ARRAY (índice por número de columna)
    fullRowValues: fullRowData,
    
    // *** NUEVA PROPIEDAD ***
    // ESTA PROPIEDAD CONTIENE LOS VALORES DE LA FILA MAPPEADOS USANDO EL ENCABEZADO (Fila 1) COMO CLAVE
    fullRowMap: fullRowMap,
  };

  // 5. **Invocar el Webhook de Make.**
  try {
    const options = {
      method: "post",
      contentType: "application/json",
      payload: JSON.stringify(payload),
      muteHttpExceptions: true // Para manejar errores de Make sin detener el script
    };

    const response = UrlFetchApp.fetch(WEBHOOK_URL, options);
    console.log("Webhook successfully called. Response:", response.getContentText());

  } catch (error) {
    console.error("Error calling Make Webhook:", error);
  }
}
