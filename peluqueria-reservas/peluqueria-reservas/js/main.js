/* PELUQUERIA - JavaScript Principal */

document.addEventListener('DOMContentLoaded', function() {
    
    // NAVEGACION
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.querySelector('i').classList.remove('fa-times');
            navToggle.querySelector('i').classList.add('fa-bars');
        });
    });

    // CONFIGURAR FECHA MINIMA
    const fechaInput = document.getElementById('fecha');
    const hoy = new Date();
    const manana = new Date(hoy);
    manana.setDate(manana.getDate() + 1);
    
    const formatoFecha = (fecha) => {
        const year = fecha.getFullYear();
        const month = String(fecha.getMonth() + 1).padStart(2, '0');
        const day = String(fecha.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };
    
    fechaInput.min = formatoFecha(manana);
    fechaInput.value = formatoFecha(manana);

    // FORMULARIO DE RESERVA
    const reservaForm = document.getElementById('reservaForm');
    const btnSubmit = document.getElementById('btnSubmit');
    const spinner = document.getElementById('spinner');

    reservaForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const formData = {
            nombre: document.getElementById('nombre').value.trim(),
            email: document.getElementById('email').value.trim(),
            telefono: document.getElementById('telefono').value.trim(),
            servicio: document.getElementById('servicio').value,
            fecha: document.getElementById('fecha').value,
            hora: document.getElementById('hora').value,
            comentarios: document.getElementById('comentarios').value.trim()
        };

        if (!formData.nombre || !formData.email || !formData.telefono || 
            !formData.servicio || !formData.fecha || !formData.hora) {
            mostrarError('Por favor completa todos los campos obligatorios');
            return;
        }

        btnSubmit.disabled = true;
        spinner.classList.remove('hidden');
        btnSubmit.querySelector('span').textContent = 'Procesando...';

        try {
            const response = await fetch('/api/reservar', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (data.success) {
                mostrarExito(data.reserva);
                reservaForm.reset();
                fechaInput.value = formatoFecha(manana);
            } else {
                mostrarError(data.message || 'Error al procesar la reserva');
            }
        } catch (error) {
            console.error('Error:', error);
            mostrarError('Error de conexion. Intenta nuevamente.');
        } finally {
            btnSubmit.disabled = false;
            spinner.classList.add('hidden');
            btnSubmit.querySelector('span').textContent = 'Confirmar Reserva';
        }
    });

    function mostrarExito(reserva) {
        const modal = document.getElementById('modalExito');
        const detalles = document.getElementById('modalDetalles');
        
        const fechaObj = new Date(reserva.fecha + 'T00:00:00');
        const fechaFormateada = fechaObj.toLocaleDateString('es-ES', {
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
        });

        detalles.innerHTML = `
            <p><strong>Reserva:</strong> ${reserva.numeroReserva}</p>
            <p><strong>Servicio:</strong> ${reserva.servicio}</p>
            <p><strong>Fecha:</strong> ${fechaFormateada}</p>
            <p><strong>Hora:</strong> ${reserva.hora}</p>
        `;

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function mostrarError(mensaje) {
        document.getElementById('errorMensaje').textContent = mensaje;
        document.getElementById('modalError').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    document.getElementById('modalExito').addEventListener('click', function(e) {
        if (e.target === this) cerrarModal();
    });

    document.getElementById('modalError').addEventListener('click', function(e) {
        if (e.target === this) cerrarModalError();
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    });
});

function cerrarModal() {
    document.getElementById('modalExito').classList.add('hidden');
    document.body.style.overflow = '';
}

function cerrarModalError() {
    document.getElementById('modalError').classList.add('hidden');
    document.body.style.overflow = '';
}
