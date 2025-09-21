// Validación y envío del formulario de contacto

const form = document.getElementById('contact-form');
const messageDiv = document.getElementById('form-message');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Obtener valores
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validar campos requeridos
    if (!name || !email || !message) {
        messageDiv.textContent = 'Por favor, completa todos los campos requeridos.';
        messageDiv.style.color = 'red';
        return;
    }

    // Validar formato de email
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
        messageDiv.textContent = 'Por favor, ingresa un correo electrónico válido.';
        messageDiv.style.color = 'red';
        return;
    }

    // Simular envío (en un sitio real, aquí iría el código para enviar a un servidor)
    messageDiv.textContent = '¡Gracias! Tu consulta ha sido enviada. Te contactaremos pronto.';
    messageDiv.style.color = 'green';

    // Limpiar formulario
    form.reset();
});