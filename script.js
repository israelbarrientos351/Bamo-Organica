// Efecto de Scroll en el Header
// Auto-expand textarea
const textarea = document.querySelector('#contactForm textarea');
if (textarea) {
    textarea.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = this.scrollHeight + 'px';
    });
}

window.addEventListener('scroll', function() {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Animación simple para el formulario
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const btn = document.querySelector('.btn-submit');
    const successMsg = document.getElementById('form-success');
    const accessKey = this.querySelector('input[name="access_key"]')?.value?.trim();

    if (!accessKey || accessKey === 'TU_CLAVE_AQUI') {
        alert('Falta configurar la clave de Web3Forms. Reemplaza TU_CLAVE_AQUI por tu access key real para poder enviar el formulario.');
        return;
    }

    btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Enviando...';
    btn.disabled = true;
    successMsg.style.display = 'none';

    const formData = new FormData(this);

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();

        if (data.success) {
            btn.innerHTML = '<i class="fas fa-check"></i> ¡Enviado con éxito!';
            btn.style.background = '#25d366';
            successMsg.style.display = 'flex';
            this.reset();
            textarea.style.height = '70px';
        } else {
            btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Solicitud';
            btn.disabled = false;
            alert(data.message || 'Error al enviar. Verifica la configuración del formulario e intenta de nuevo.');
        }
    } catch (err) {
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Solicitud';
        btn.disabled = false;
        alert('Error de conexión. Por favor intenta de nuevo.');
    }
});

// Efecto de aparición suave para las tarjetas al hacer scroll
const observerOptions = { threshold: 0.2 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate__fadeInUp');
            entry.target.style.opacity = "1";
        }
    });
}, observerOptions);

document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = "0";
    observer.observe(card);
});

// Acordeon FAQ: evita parpadeo y deja solo una pregunta abierta
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const summary = item.querySelector('summary');
    summary.addEventListener('click', (e) => {
        e.preventDefault();
        const willOpen = !item.open;

        faqItems.forEach(other => {
            other.open = false;
        });

        if (willOpen) {
            item.open = true;
        }
    });
});