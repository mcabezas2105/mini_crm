const API_URL = 'http://localhost:3000';

// --- Clientes ---
async function cargarClientes() {
    const res = await fetch(`${API_URL}/clientes`);
    const clientes = await res.json();
    
    const lista = document.getElementById('listaClientes');
    const select = document.getElementById('clienteSelect');
    
    lista.innerHTML = '';
    select.innerHTML = '<option value="">Selecciona cliente</option>';
    
    clientes.forEach(c => {
        lista.innerHTML += `<li>${c.nombre} (${c.email})</li>`;
        select.innerHTML += `<option value="${c.id}">${c.nombre}</option>`;
    });
}

async function crearCliente() {
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const empresa = document.getElementById('empresa').value;

    if(!nombre || !email || !telefono) {
        alert('Nombre, email y teléfono son obligatorios.');
        return;
    }

    const res = await fetch(`${API_URL}/clientes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, telefono, empresa })
    });

    const data = await res.json();
    if(res.ok){
        alert('Cliente creado correctamente');
        document.getElementById('nombre').value = '';
        document.getElementById('email').value = '';
        document.getElementById('telefono').value = '';
        document.getElementById('empresa').value = '';
        cargarClientes();
    } else {
        alert(data.error);
    }
}

// --- Oportunidades ---
async function cargarOportunidades() {
    const res = await fetch(`${API_URL}/oportunidades`);
    const oportunidades = await res.json();
    
    const lista = document.getElementById('listaOportunidades');
    lista.innerHTML = '';
    
    oportunidades.forEach(o => {
        lista.innerHTML += `<li>${o.titulo} - Cliente: ${o.cliente_nombre} - Monto: ${o.monto} - Estado: ${o.estado}</li>`;
    });
}

async function crearOportunidad() {
    const cliente_id = document.getElementById('clienteSelect').value;
    const titulo = document.getElementById('titulo').value;
    const monto = document.getElementById('monto').value;
    const estado = document.getElementById('estado').value;

    if(!cliente_id || !titulo || !monto) {
        alert('Cliente, título y monto son obligatorios.');
        return;
    }

    const res = await fetch(`${API_URL}/oportunidades`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cliente_id, titulo, monto, estado })
    });

    const data = await res.json();
    if(res.ok){
        alert('Oportunidad creada correctamente');
        document.getElementById('titulo').value = '';
        document.getElementById('monto').value = '';
        cargarOportunidades();
    } else {
        alert(data.error);
    }
}

// --- Exportar ---
function exportarOportunidades() {
    window.open(`${API_URL}/oportunidades/export`, '_blank');
}

// --- Inicialización ---
cargarClientes();
cargarOportunidades();