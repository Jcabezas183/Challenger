# 🎁 Sorte de Amigo Secreto

Aplicación web para realizar sorteos de amigo secreto entre un grupo de hasta 10 participantes. Permite ingresar nombres, validarlos, mostrarlos en una lista y realizar el sorteo de forma aleatoria sin repetir resultados.

📋Características
* ✅ Agrega Nombres de amigos (máximo 10).
* ✅ Valida que los nombres no contengan números ni caracteres especiales.
* ✅ Muestra la lista de amigos ingresados.
* ✅ Realiza el sorteo de forma aleatoria.
* ✅ Evita repetir amigos ya sorpteados.
* ✅ Muestra mensajes de alerta para errores o acciones completadas

 📍Validaciones
 1. El nombre no puede estar vacío.
 2. El nombre debe contener solo letras y espacion
 3. No se permite Número y símbolos.
 4. Se permite un máximo de 10 amigod.
 5. Se muestra un mensaje cuando se alcanza el límite.

 🚀 Como Usar
 1. Escribe el nombre de un amigo en el campo de texto.
 2. Haz clic en agregar.
 3. Repite hasta tener 10 amigos
 4. Has clic en sortear para revelar un amigo secreto
 5. el sistemna evitará repetir  sorteos y mostrara un mensaje si todos ya fueron sorteados.

Estructura del Proyecto
/ amigo-secreto
│
├── index.html         # Interfaz principal
├── style.css          # Estilos opcionales
└── script.js          # Lógica del sorteo y validaciones

📌 Mejoras Futuras
Evitar nombres duplicados.
Mostrar contador d eamigos ingresados.
Desactivar botón de agregar al llegar a 10.
Guardar resultados del sorteo.
Exportar lista en pdf o excel.
