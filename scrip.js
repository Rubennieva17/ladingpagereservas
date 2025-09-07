function setMinDate() {
  const fechaInput = document.querySelector('#fecha');
  if (!fechaInput) return;

  const hoy = new Date();
  const yyyy = hoy.getFullYear();
  const mm = String(hoy.getMonth() + 1).padStart(2, '0');
  const dd = String(hoy.getDate()).padStart(2, '0');

  const minDate = `${yyyy}-${mm}-${dd}`;
  fechaInput.setAttribute('min', minDate);
}

// Ejemplo de uso con localStorage
const LS_KEY = 'reserva_data';

function setReservaData(data) {
  localStorage.setItem(LS_KEY, JSON.stringify(data));
}

function getReservaData() {
  return JSON.parse(localStorage.getItem(LS_KEY) || '[]');
}