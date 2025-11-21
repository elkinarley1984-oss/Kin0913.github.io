/**
 * ============================================
 * SISTEMA DE VALIDACIÓN DEL FORMULARIO
 * ============================================
 * 
 * Este script implementa un sistema de validación en dos niveles:
 * 
 * 1. VALIDACIÓN EN TIEMPO REAL (on blur):
 *    - Se ejecuta cuando el usuario sale de un campo (evento 'blur')
 *    - Valida inmediatamente después de que el usuario termina de escribir
 *    - Proporciona retroalimentación instantánea
 * 
 * 2. VALIDACIÓN AL ENVIAR (on submit):
 *    - Se ejecuta cuando el usuario hace clic en "Enviar"
 *    - Valida todos los campos antes de procesar el formulario
 *    - Previene el envío si hay errores
 * 
 * Además, incluye validación mientras el usuario escribe (on input)
 * para corregir errores automáticamente cuando se resuelven.
 */

// ============================================
// REFERENCIAS A ELEMENTOS DEL DOM
// ============================================
// Obtenemos referencias a todos los elementos del formulario que necesitamos manipular
const form = document.getElementById('contactForm');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const submitButton = document.getElementById('submitButton');
const buttonLoader = document.getElementById('buttonLoader');
const successMessage = document.getElementById('successMessage');

// Referencias a los elementos donde se mostrarán los mensajes de error
const fullNameError = document.getElementById('fullNameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');

// ============================================
// FUNCIONES DE VALIDACIÓN
// ============================================

/**
 * Valida si un email tiene un formato válido usando expresión regular
 * @param {string} email - El email a validar
 * @returns {boolean} - true si el email es válido, false en caso contrario
 * 
 * La expresión regular /^[^\s@]+@[^\s@]+\.[^\s@]+$/ verifica:
 * - ^[^\s@]+ : Al menos un carácter que no sea espacio ni @ al inicio
 * - @ : Debe contener un símbolo @
 * - [^\s@]+ : Al menos un carácter que no sea espacio ni @ después del @
 * - \. : Debe contener un punto literal
 * - [^\s@]+$ : Al menos un carácter que no sea espacio ni @ al final
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Muestra un mensaje de error para un campo específico
 * @param {HTMLElement} input - El campo de entrada que tiene el error
 * @param {HTMLElement} errorElement - El elemento donde se mostrará el mensaje
 * @param {string} message - El mensaje de error a mostrar
 * 
 * Esta función:
 * 1. Agrega la clase 'error' al campo para cambiar su estilo visual (borde rojo)
 * 2. Remueve la clase 'success' si existía
 * 3. Establece el texto del mensaje de error
 * 4. Muestra el mensaje con una animación (clase 'show')
 */
function showError(input, errorElement, message) {
    input.classList.add('error');
    input.classList.remove('success');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

/**
 * Muestra que un campo es válido (sin errores)
 * @param {HTMLElement} input - El campo de entrada válido
 * @param {HTMLElement} errorElement - El elemento del mensaje de error
 * 
 * Esta función:
 * 1. Remueve la clase 'error' del campo
 * 2. Agrega la clase 'success' para mostrar borde verde
 * 3. Oculta el mensaje de error
 * 4. Limpia el texto del mensaje
 */
function showSuccess(input, errorElement) {
    input.classList.remove('error');
    input.classList.add('success');
    errorElement.classList.remove('show');
    errorElement.textContent = '';
}

/**
 * Limpia todos los errores y estados del formulario
 * Se usa después de enviar el formulario exitosamente
 */
function clearAllErrors() {
    // Remueve las clases de error y success de todos los campos
    [fullNameInput, emailInput, messageInput].forEach(input => {
        input.classList.remove('error', 'success');
    });
    
    // Oculta y limpia todos los mensajes de error
    [fullNameError, emailError, messageError].forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
    
    // Oculta el mensaje de éxito si estaba visible
    successMessage.classList.remove('show');
}

// ============================================
// VALIDACIÓN EN TIEMPO REAL (Evento 'blur')
// ============================================
// Se ejecuta cuando el usuario sale de un campo (pierde el foco)

/**
 * Validación del campo "Nombre Completo" al salir del campo
 * Reglas de validación:
 * - No puede estar vacío
 * - Debe tener al menos 3 caracteres
 */
fullNameInput.addEventListener('blur', () => {
    const value = fullNameInput.value.trim(); // trim() elimina espacios al inicio y final
    if (value === '') {
        showError(fullNameInput, fullNameError, 'El nombre completo es obligatorio');
    } else if (value.length < 3) {
        showError(fullNameInput, fullNameError, 'El nombre debe tener al menos 3 caracteres');
    } else {
        showSuccess(fullNameInput, fullNameError);
    }
});

/**
 * Validación del campo "Correo Electrónico" al salir del campo
 * Reglas de validación:
 * - No puede estar vacío
 * - Debe tener un formato de email válido (usando la función isValidEmail)
 */
emailInput.addEventListener('blur', () => {
    const value = emailInput.value.trim();
    if (value === '') {
        showError(emailInput, emailError, 'El correo electrónico es obligatorio');
    } else if (!isValidEmail(value)) {
        showError(emailInput, emailError, 'Ingresa un correo electrónico válido');
    } else {
        showSuccess(emailInput, emailError);
    }
});

/**
 * Validación del campo "Mensaje" al salir del campo
 * Reglas de validación:
 * - No puede estar vacío
 * - Debe tener al menos 10 caracteres
 */
messageInput.addEventListener('blur', () => {
    const value = messageInput.value.trim();
    if (value === '') {
        showError(messageInput, messageError, 'El mensaje es obligatorio');
    } else if (value.length < 10) {
        showError(messageInput, messageError, 'El mensaje debe tener al menos 10 caracteres');
    } else {
        showSuccess(messageInput, messageError);
    }
});

// ============================================
// CORRECCIÓN AUTOMÁTICA AL ESCRIBIR (Evento 'input')
// ============================================
// Si un campo tiene error y el usuario empieza a escribir,
// se valida automáticamente para corregir el error cuando sea posible

/**
 * Corrige automáticamente el error del nombre cuando el usuario escribe
 * Solo se activa si el campo tenía un error previo
 */
fullNameInput.addEventListener('input', () => {
    if (fullNameInput.classList.contains('error')) {
        const value = fullNameInput.value.trim();
        // Si ahora cumple las condiciones, muestra éxito automáticamente
        if (value !== '' && value.length >= 3) {
            showSuccess(fullNameInput, fullNameError);
        }
    }
});

/**
 * Corrige automáticamente el error del email cuando el usuario escribe
 */
emailInput.addEventListener('input', () => {
    if (emailInput.classList.contains('error')) {
        const value = emailInput.value.trim();
        if (value !== '' && isValidEmail(value)) {
            showSuccess(emailInput, emailError);
        }
    }
});

/**
 * Corrige automáticamente el error del mensaje cuando el usuario escribe
 */
messageInput.addEventListener('input', () => {
    if (messageInput.classList.contains('error')) {
        const value = messageInput.value.trim();
        if (value !== '' && value.length >= 10) {
            showSuccess(messageInput, messageError);
        }
    }
});

// ============================================
// VALIDACIÓN COMPLETA AL ENVIAR (Evento 'submit')
// ============================================

/**
 * Valida todos los campos del formulario antes de enviarlo
 * @returns {boolean} - true si todos los campos son válidos, false si hay errores
 * 
 * Esta función:
 * 1. Valida cada campo individualmente
 * 2. Muestra errores para todos los campos inválidos
 * 3. Retorna true solo si TODOS los campos son válidos
 */
function validateForm() {
    let isValid = true; // Bandera que indica si el formulario es válido
    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Validar nombre completo
    if (fullName === '') {
        showError(fullNameInput, fullNameError, 'El nombre completo es obligatorio');
        isValid = false; // Marca el formulario como inválido
    } else if (fullName.length < 3) {
        showError(fullNameInput, fullNameError, 'El nombre debe tener al menos 3 caracteres');
        isValid = false;
    } else {
        showSuccess(fullNameInput, fullNameError); // Campo válido
    }

    // Validar correo electrónico
    if (email === '') {
        showError(emailInput, emailError, 'El correo electrónico es obligatorio');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError(emailInput, emailError, 'Ingresa un correo electrónico válido');
        isValid = false;
    } else {
        showSuccess(emailInput, emailError);
    }

    // Validar mensaje
    if (message === '') {
        showError(messageInput, messageError, 'El mensaje es obligatorio');
        isValid = false;
    } else if (message.length < 10) {
        showError(messageInput, messageError, 'El mensaje debe tener al menos 10 caracteres');
        isValid = false;
    } else {
        showSuccess(messageInput, messageError);
    }

    return isValid; // Retorna el estado de validación
}

// ============================================
// MANEJO DEL ENVÍO DEL FORMULARIO
// ============================================

/**
 * Event listener para el evento 'submit' del formulario
 * Previene el envío por defecto y ejecuta la validación personalizada
 */
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Previene el envío normal del formulario (recarga de página)

    // Limpiar mensaje de éxito anterior si existía
    successMessage.classList.remove('show');

    // Validar todos los campos
    if (validateForm()) {
        // Si la validación es exitosa:
        
        // 1. Recopilar los datos del formulario antes de limpiarlo
        const formData = {
            fullName: fullNameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim(),
            timestamp: new Date().toISOString() // Agregar timestamp para simular envío real
        };
        
        // 2. Mostrar indicador de carga
        submitButton.classList.add('loading');
        submitButton.disabled = true; // Deshabilita el botón para evitar múltiples envíos

        // 3. Simular el envío (en una aplicación real, aquí harías una petición AJAX/Fetch)
        setTimeout(() => {
            // 3.1. Simular envío al servidor: Imprimir datos en consola en formato JSON
            console.log('📤 Enviando datos al servidor...');
            console.log('📋 Datos del formulario (JSON):', JSON.stringify(formData, null, 2));
            console.log('✅ Datos enviados correctamente');
            
            // 3.2. Ocultar indicador de carga
            submitButton.classList.remove('loading');
            submitButton.disabled = false;

            // 3.3. Mostrar mensaje de éxito
            successMessage.classList.add('show');

            // 3.4. Limpiar el formulario y todos los estados
            form.reset(); // Resetea todos los campos del formulario
            clearAllErrors();

            // Ocultar mensaje de éxito después de 5 segundos automáticamente
            setTimeout(() => {
                successMessage.classList.remove('show');
            }, 5000);

            // Hacer scroll suave hacia el mensaje de éxito para que el usuario lo vea
            successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 1500); // Simula un delay de 1.5 segundos (tiempo de "envío")
    } else {
        // Si hay errores de validación:
        
        // Encontrar el primer campo con error
        const firstError = form.querySelector('.error');
        if (firstError) {
            // Enfocar automáticamente el primer campo con error
            firstError.focus();
            // Hacer scroll suave hacia ese campo para que el usuario lo vea
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
});

// ============================================
// LIMPIEZA DEL MENSAJE DE ÉXITO
// ============================================

/**
 * Oculta el mensaje de éxito cuando el usuario hace clic en cualquier parte del formulario
 * Esto mejora la experiencia de usuario al permitir que el mensaje se oculte manualmente
 */
form.addEventListener('click', () => {
    if (successMessage.classList.contains('show')) {
        successMessage.classList.remove('show');
    }
});

