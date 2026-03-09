/**
 * BARBERÍA ELEGANCE - JavaScript Principal
 * Maneja navegación, validación de formulario y envío de reservas
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // NAVEGACIÓN
    // ========================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // ========================================
    // CONFIGURACIÓN DE FECHA MÍNIMA
    // ========================================
    const fechaInput = document.getElementById('fecha');
    const hoy = new Date();
    const manana = new Date(hoy);
    manana.setDate(manana.getDate() + 1);
    
    // Formatear fecha para input date (YYYY-MM-DD)
    const formatoFecha = (fecha) => {
        const year = fecha.getFullYear();
        const month = String(fecha.getMonth() + 1).padStart(2, '0');
        const day = String(fecha.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };
    
    fechaInput.min = formatoFecha(manana);
    fechaInput.value = formatoFecha(manana);

    // ========================================
    // VALIDACIÓN DE FORMULARIO
    // ========================================
    const reservaForm = document.getElementById('reservaForm');
    const btnSubmit = document.getElementById('btnSubmit');
    const spinner = document.getElementById('spinner');

    // Validación en tiempo real
    const inputs = reservaForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validarCampo(input));
        input.addEventListener('input', () => limpiarError(input));
    });

    function validarCampo(campo) {
        const valor = campo.value.trim();
        const nombre = campo.name;
        let esValido = true;
        let mensaje = '';

        switch(nombre) {
            case 'nombre':
                if (!valor) {
                    esValido = false;
                    mensaje = 'El nombre es obligatorio';
                } else if (valor.length < 3) {
                    esValido = false;
                    mensaje = 'Mínimo 3 caracteres';
                } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor)) {
                    esValido = false;
                    mensaje = 'Solo letras y espacios';
                }
                break;

            case 'email':
                if (!valor) {
                    esValido = false;
                    mensaje = 'El correo es obligatorio';
                } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
                    esValido = false;
                    mensaje = 'Correo electrónico inválido';
                }
                break;

            case 'telefono':
                if (!valor) {
                    esValido = false;
                    mensaje = 'El teléfono es obligatorio';
                } else if (!/^[+\d\s-]{8,}$/.test(valor)) {
                    esValido = false;
                    mensaje = 'Número de teléfono inválido';
                }
                break;

            case 'servicio':
                if (!valor) {
                    esValido = false;
                    mensaje = 'Selecciona un servicio';
                }
                break;

            case 'fecha':
                if (!valor) {
                    esValido = false;
                    mensaje = 'Selecciona una fecha';
                } else {
                    const fechaSeleccionada = new Date(valor);
                    const fechaMinima = new Date();
                    fechaMinima.setDate(fechaMinima.getDate());
                    fechaMinima.setHours(0, 0, 0, 0);
                    
                    if (fechaSeleccionada < fechaMinima) {
                        esValido = false;
                        mensaje = 'La fecha debe ser hoy o posterior';
                    }
                }
                break;

            case 'hora':
                if (!valor) {
                    esValido = false;
                    mensaje = 'Selecciona una hora';
                }
                break;
        }

        if (!esValido) {
            mostrarError(campo, mensaje);
        }

        return esValido;
    }

    function mostrarError(campo, mensaje) {
        campo.classList.add('error');
        const errorElement = document.getElementById(`error-${campo.name}`);
        if (errorElement) {
            errorElement.textContent = mensaje;
        }
    }

    function limpiarError(campo) {
        campo.classList.remove('error');
        const errorElement = document.getElementById(`error-${campo.name}`);
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    function validarFormulario() {
        const camposRequeridos = ['nombre', 'email', 'telefono', 'servicio', 'fecha', 'hora'];
        let esValido = true;

        camposRequeridos.forEach(nombre => {
            const campo = document.getElementById(nombre);
            if (!validarCampo(campo)) {
                esValido = false;
            }
        });

        return esValido;
    }

    // ========================================
    // ENVÍO DE FORMULARIO
    // ========================================
    reservaForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Validar formulario
        if (!validarFormulario()) {
            // Scroll al primer error
            const primerError = document.querySelector('.error');
            if (primerError) {
                primerError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Mostrar spinner y deshabilitar botón
        btnSubmit.disabled = true;
        spinner.classList.remove('hidden');
        btnSubmit.querySelector('span').textContent = 'Procesando...';

        // Recopilar datos del formulario
        const formData = {
            nombre: document.getElementById('nombre').value.trim(),
            email: document.getElementById('email').value.trim(),
            telefono: document.getElementById('telefono').value.trim(),
            servicio: document.getElementById('servicio').value,
            barbero: document.getElementById('barbero').value || 'Sin preferencia',
            fecha: document.getElementById('fecha').value,
            hora: document.getElementById('hora').value,
            comentarios: document.getElementById('comentarios').value.trim()
        };

        try {
            const response = await fetch('/api/reservar', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (response.ok && data.success) {
                // Mostrar modal de éxito
                mostrarModalExito(data.reserva);
                // Limpiar formulario
                reservaForm.reset();
                fechaInput.value = formatoFecha(manana);
            } else {
                // Mostrar modal de error
                mostrarModalError(data.message || 'Error al procesar la reserva');
            }

        } catch (error) {
            console.error('Error:', error);
            mostrarModalError('Error de conexión. Por favor, intenta nuevamente.');
        } finally {
            // Restaurar botón
            btnSubmit.disabled = false;
            spinner.classList.add('hidden');
            btnSubmit.querySelector('span').textContent = 'Confirmar Reserva';
        }
    });

    // ========================================
    // MODALES
    // ========================================
    const modalConfirmacion = document.getElementById('modalConfirmacion');
    const modalError = document.getElementById('modalError');

    function mostrarModalExito(reserva) {
        const modalDetalles = document.getElementById('modalDetalles');
        
        // Formatear fecha para mostrar
        const fechaObj = new Date(reserva.fecha + 'T00:00:00');
        const fechaFormateada = fechaObj.toLocaleDateString('es-CL', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        modalDetalles.innerHTML = `
            <p><strong>Cliente:</strong> ${reserva.nombre}</p>
            <p><strong>Servicio:</strong> ${reserva.servicio}</p>
            <p><strong>Fecha:</strong> ${fechaFormateada}</p>
            <p><strong>Hora:</strong> ${reserva.hora}</p>
            <p><strong>Barbero:</strong> ${reserva.barbero}</p>
            <div class="numero-reserva">Reserva #${reserva.numeroReserva}</div>
        `;

        modalConfirmacion.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function mostrarModalError(mensaje) {
        document.getElementById('modalErrorMensaje').textContent = mensaje;
        modalError.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    // Cerrar modales al hacer clic fuera
    modalConfirmacion.addEventListener('click', function(e) {
        if (e.target === modalConfirmacion) {
            cerrarModal();
        }
    });

    modalError.addEventListener('click', function(e) {
        if (e.target === modalError) {
            cerrarModalError();
        }
    });

    // Cerrar con tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (!modalConfirmacion.classList.contains('hidden')) {
                cerrarModal();
            }
            if (!modalError.classList.contains('hidden')) {
                cerrarModalError();
            }
        }
    });

    // ========================================
    // SCROLL SUAVE
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========================================
    // ANIMACIONES AL SCROLL
    // ========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observar elementos para animar
    document.querySelectorAll('.servicio-card, .barbero-card, .feature-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    // Agregar clase de animación
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});

// ========================================
// FUNCIONES GLOBALES
// ========================================
function cerrarModal() {
    const modal = document.getElementById('modalConfirmacion');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

function cerrarModalError() {
    const modal = document.getElementById('modalError');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}
