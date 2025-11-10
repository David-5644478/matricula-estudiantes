const form = document.getElementById('registroForm');
const tablaBody = document.querySelector('#tablaEstudiantes tbody');
const mensajeError = document.getElementById('mensajeError');
const btnLimpiar = document.getElementById('limpiarTabla');
const telefonoInput = document.getElementById('telefono');

let numeroMatricula = Number(localStorage.getItem('lastMatricula') || 0) + 1;

// Evitar que se escriban letras en el campo de teléfono
telefonoInput.addEventListener('input', () => {
  telefonoInput.value = telefonoInput.value.replace(/\D/g, ''); // Solo números
});

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const id = document.getElementById('id').value.trim();
  const encargado = document.getElementById('encargado').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const fechaNacimiento = document.getElementById('fechaNacimiento').value;
  const grado = document.getElementById('grado').value.trim();

  // Validación
  if (!nombre || !id || !encargado || !telefono || !fechaNacimiento || !grado) {
    mensajeError.textContent = '⚠️ Todos los campos son obligatorios.';
    return;
  }

  mensajeError.textContent = '';

  const [a, m, d] = fechaNacimiento.split('-');
  const fechaFormateada = `${d}/${m}/${a}`;

  const fila = document.createElement('tr');
  fila.innerHTML = `
    <td>${numeroMatricula}</td>
    <td>${nombre}</td>
    <td>${id}</td>
    <td>${encargado}</td>
    <td>${telefono}</td>
    <td>${fechaFormateada}</td>
    <td>${grado}</td>
  `;

  tablaBody.appendChild(fila);

  localStorage.setItem('lastMatricula', numeroMatricula);
  numeroMatricula++;

  form.reset();
});

btnLimpiar.addEventListener('click', function () {
  const confirmar = confirm('¿Seguro que quieres borrar todos los registros?');
  if (confirmar) {
    tablaBody.innerHTML = '';
    localStorage.removeItem('lastMatricula');
    numeroMatricula = 1;
    alert('✅ Tabla limpiada correctamente.');
  }
});
