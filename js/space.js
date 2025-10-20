const input = document.getElementById('inputBuscar')
const contenedor = document.getElementById('contenedor')
const btnBuscar = document.getElementById('btnBuscar')

btnBuscar.addEventListener('click', async () => {
    const ingresado = input.value
    const valor = ingresado.trim();
    if (!valor) return alert('Por favor ingrese un término de búsqueda válido.');



    contenedor.innerHTML = '<p>Cargando resultados...</p>';


    const respuesta = await fetch(`https://images-api.nasa.gov/search?q=${valor}`);
    const data = await respuesta.json();


    const items = data.collection.items;

    if (!items.length) {
        resultados.innerHTML = "No se encontraron resultados.";
        return;


    }

    contenedor.innerHTML = '';
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const titulo = item.data[0].title;
        const descripcion = item.data[0].description;
        const imagen = item.links ? item.links[0].href : '';

        contenedor.innerHTML += `
  <div class="col-md-4 col-sm-6 mb-4">
    <div class="card shadow-sm h-100">
      <img src="${imagen}" class="card-img-top" alt="${titulo}" style="height: 200px; object-fit: cover;">
      <div class="card-body" background-color: #f8f9fa;">
        <h5 class="card-title">${titulo}</h5>
        <p class="card-text ">${descripcion}</p>
      </div>
      <div class="card-footer text-muted small text-end">
        ${item.data[0].date_created ? new Date(item.data[0].date_created).toLocaleDateString('es-ES') : ''}
      </div>
    </div>
  </div>
`;
    }
})