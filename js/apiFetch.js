async function obtener() {
    const response = await fetch('https://examen-back-fmf.onrender.com/marcas');
    const data = await response.json();
    console.log(data);
    return data;
}

async function crear(nombre, pais_origen, fundacion) {
    const response = await fetch('https://examen-back-fmf.onrender.com/marcas', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            nombre: nombre,
            pais_origen: pais_origen,
            fundacion: fundacion
        }),
    });
    
    let data = {};
    if (response.status !== 204 && response.status !== 205) {
        data = await response.json();
    }

    if (response.ok) {
        console.log(data);
        alert('Marca creada correctamente');
    } else {
        console.log(data);

    }
}

async function editar(id) {
    const response = await fetch('https://examen-back-fmf.onrender.com/marcas/' + id, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            nombre: document.getElementById('nombreEditar').value,
            pais_origen: document.getElementById('pais_origenEditar').value,
            fundacion: document.getElementById('fundacionEditar').value
        }),
    });
    
    let data = {};
    if (response.status !== 204 && response.status !== 205) {
        data = await response.json();
    }

    if (response.ok) {
        console.log(data);
        alert('Marca editada correctamente');
    } else {
        console.log(data);
    }
}

async function eliminar(id) {
    const response = await fetch('https://examen-back-fmf.onrender.com/marcas/' + id, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        }
    });

    let data = {};
    if (response.status !== 204 && response.status !== 205) {
        data = await response.json();
    }

    if (response.ok) {
        console.log(data);
        alert('Marca eliminada correctamente');
    } else {
        console.log(data);
    }
}

async function llenarTabla() {
    const tbody = document.getElementById('lista-marcas');
    if (tbody) {
        const data = await obtener();
        tbody.innerHTML = '';
        data.forEach(marca => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${marca.id}</td>
                <td>${marca.nombre}</td>
                <td>${marca.pais_origen}</td>
                <td>${marca.fundacion}</td>
            `;
            tbody.appendChild(tr);
        });
    }
}

window.onload = function () {
    llenarTabla();
};