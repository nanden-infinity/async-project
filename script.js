const xhr = new XMLHttpRequest();

xhr.open('GET', '/moves.json');

xhr.addEventListener('load', function () {
  if (xhr.status === 200 && xhr.readyState === 4) {
    console.log('certo');
    pushDate(JSON.parse(xhr.responseText), mostrarDados);
  }
});

function pushDate(data, callback) {
  const delay = Math.floor(Math.random() * 3000) + 200;
  loadData(delay);
  setTimeout(() => {
    callback(data);
  }, delay);
}

const listItems = document.querySelector('.list--items');
function mostrarDados(movie) {
  listItems.innerHTML = '';
  const overlay = document.getElementById('overlay');

  // mostrar spinner

  movie.forEach(item => {
    const value = item.damage ?? item.heal ?? item.defense ?? item.evasion;

    const li = document.createElement('li');
    li.className = 'item';
    li.innerHTML = `
            <div class='card'>
              <p>${item.id}</p>
              <h1 class='titulo'>${item.name}</h1>
                <h3 class='value'>${value || 99}</h3>
            </div> `;

    listItems.appendChild(li);
  });
}

xhr.send();

// JS
function loadData(delay) {
  const overlay = document.getElementById('overlay');

  // mostrar spinner
  overlay.classList.remove('hidden');

  console.log('dados carregados td');
  // simular carregamento (ex: AJAX)
  setTimeout(() => {
    overlay.classList.add('hidden');
    console.log('dados carregados');
  }, delay - 200);
}
