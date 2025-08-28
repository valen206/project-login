// URL base de la API
const API_URL = 'http://localhost:3000/api';

// Elementos del DOM
const form = document.getElementById('personaForm');
const contenedorCards = document.getElementById('contenedorCards');
const templateCard = document.getElementById('templateCard').content;
const btnCancelar = document.getElementById('btnCancelar');
const previewImagen = document.getElementById('previewImagen');

let editando = false;

// Eventos
document.addEventListener('DOMContentLoaded', listarProductos);
form.addEventListener('submit', guardarProducto);
btnCancelar.addEventListener('click', resetFormulario);
document.getElementById('imagen').addEventListener('change', mostrarPreview);

// Mostrar vista previa de la imagen
function mostrarPreview(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = () => {
            previewImagen.src = reader.result;
            previewImagen.style.display = 'block';
        };
        reader.readAsDataURL(file);
    } else {
        previewImagen.style.display = 'none';
    }
}

// Listar productos
async function listarProductos() {
    try {
        const response = await fetch(`${API_URL}/productos`);
        const productos = await response.json();

        contenedorCards.innerHTML = '';
        productos.forEach(producto => mostrarProducto(producto));
    } catch (error) {
        console.error('Error al listar productos:', error);
    }
}

// Mostrar producto en el DOM
function mostrarProducto(producto) {
    const card = templateCard.cloneNode(true);
    card.querySelector('.nombre').textContent = producto.nombre;
    card.querySelector('.descripcion').textContent = producto.descripcion;
    card.querySelector('.stock').textContent = `Stock: ${producto.stock}`;

    const imagen = card.querySelector('.imagen-productos');
    if (producto.imagen) {
        imagen.src = producto.imagen;
        imagen.style.display = 'block';
    }

    card.querySelector('.btn-editar').addEventListener('click', () => editarProducto(producto));
    card.querySelector('.btn-eliminar').addEventListener('click', () => eliminarProducto(producto.id_producto));

    contenedorCards.appendChild(card);
}

// Guardar producto (crear o editar)
async function guardarProducto(e) {
    e.preventDefault();

    const producto = {
        nombre: document.getElementById('nombre').value,
        descripcion: document.getElementById('descripcion').value,
        categoria: document.getElementById('categoria').value,
        entradas: parseInt(document.getElementById('entradas').value),
        salidas: parseInt(document.getElementById('salidas').value),
        stock: parseInt(document.getElementById('stock').value),
        precio: parseFloat(document.getElementById('precio').value),
        imagen: previewImagen.src || ''
    };

    try {
        const url = editando
            ? `${API_URL}/productos/${document.getElementById('id_producto').value}`
            : `${API_URL}/productos`;

        const method = editando ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(producto)
        });

        if (response.ok) {
            listarProductos();
            resetFormulario();
        } else {
            console.error('Error al guardar el producto');
        }
    } catch (error) {
        console.error('Error en guardarProducto:', error);
    }
}

// Editar producto
function editarProducto(producto) {
    document.getElementById('id_producto').value = producto.id_producto;
    document.getElementById('nombre').value = producto.nombre;
    document.getElementById('descripcion').value = producto.descripcion;
    document.getElementById('categoria').value = producto.categoria;
    document.getElementById('entradas').value = producto.entradas;
    document.getElementById('salidas').value = producto.salidas;
    document.getElementById('stock').value = producto.stock;
    document.getElementById('precio').value = producto.precio;

    if (producto.imagen) {
        previewImagen.src = producto.imagen;
        previewImagen.style.display = 'block';
    }

    editando = true;
}

// Eliminar producto
async function eliminarProducto(id) {
    try {
        const response = await fetch(`${API_URL}/productos/${id}`, { method: 'DELETE' });
        if (response.ok) {
            listarProductos();
        } else {
            console.error('Error al eliminar producto');
        }
    } catch (error) {
        console.error('Error en eliminarProducto:', error);
    }
}

// Resetear formulario
function resetFormulario() {
    form.reset();
    previewImagen.style.display = 'none';
    editando = false;
    document.getElementById('id_producto').value = '';
}