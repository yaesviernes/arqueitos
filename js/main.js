function guardarBorrador(clave, datos) {
    try {
        localStorage.setItem(clave, JSON.stringify(datos));
        mostrarNotificacion('Borrador guardado');
    } catch (e) {
        alert('Error al guardar el borrador. Espacio insuficiente.');
    }
}

function cargarBorrador(clave) {
    const datos = localStorage.getItem(clave);
    return datos ? JSON.parse(datos) : null;
}

function mostrarNotificacion(mensaje) {
    const noti = document.createElement('div');
    noti.textContent = mensaje;
    noti.style.position = 'fixed';
    noti.style.bottom = '20px';
    noti.style.left = '50%';
    noti.style.transform = 'translateX(-50%)';
    noti.style.backgroundColor = '#2ecc71';
    noti.style.color = 'white';
    noti.style.padding = '10px 20px';
    noti.style.borderRadius = '30px';
    noti.style.zIndex = '1000';
    noti.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
    document.body.appendChild(noti);
    setTimeout(() => noti.remove(), 2000);
}

function rellenarFormulario(datos, exclude = []) {
    for (let key in datos) {
        if (exclude.includes(key)) continue;
        const input = document.querySelector(`[name="${key}"], #${key}`) || document.getElementById(key);
        if (input) {
            if (input.type === 'checkbox' || input.type === 'radio') {
                input.checked = datos[key];
            } else {
                input.value = datos[key];
            }
        }
    }
}

function obtenerDatosFormulario(formId) {
    const form = document.getElementById(formId);
    if (!form) return {};
    const formData = new FormData(form);
    const datos = {};
    for (let [key, value] of formData.entries()) {
        datos[key] = value;
    }
    return datos;
}

function volverAlMenu() {
    window.location.href = '../../index.html';
}