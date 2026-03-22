import "./style.css";

// HMR para JS
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    console.log("Atualização aplicada sem reload 🔥");
  });
}
// const style = document.createElement('style');
// style.textContent = css;
// document.head.appendChild(style);

function desb() {
  const links = document.querySelectorAll("a");
  links.forEach(anchor => attachLinkListener(anchor));

  function handleClick(e) {
    e.preventDefault();
    document.querySelector(".active")?.classList.remove("active");
    e.target.classList.add("active");
  }
  function attachLinkListener(anchor) {
    if (anchor instanceof HTMLElement)
      anchor.addEventListener("click", handleClick);
  }
  const xhr = new XMLHttpRequest();

  xhr.open("GET", "/moves.json");

  xhr.addEventListener("load", function () {
    if (xhr.status === 200 && xhr.readyState === 4) {
      console.log("Dados Processado C/Sucesso");
      pushDate(JSON.parse(xhr.responseText), mostrarDados);
    } else {
      console.error(
        "Falha ao carregar /moves.json",
        xhr.status,
        xhr.statusText,
      );
    }
  });

  xhr.send();

  function pushDate(data, callback) {
    const delay = Math.floor(Math.random() * 3000) + 200;
    loadData(delay);
    setTimeout(() => {
      callback(data, delay);
    }, delay);
  }

  const listItems = document.querySelector(".list--items");
  function mostrarDados(movie, lod) {
    listItems.innerHTML = "";

    const dados = async item => {
      item = await item;
      if (item > 1260) {
        console.log("dados carregado!!!");
        console.log(`estou aqui\n tenho medo ${item && movie[0].damage}`);
        movie.forEach(item => {
          let value = item.damage ?? item.heal ?? item.defense ?? item.evasion;

          const li = document.createElement("li");
          li.className = "item";
          li.innerHTML = `
            <div class='card'>
              <p>${item.id}</p>
              <h1 class='titulo'>${item.name}</h1>
                <h3 class='value'>${value || 99}</h3>
            </div> `;

          listItems.appendChild(li);
        });
      } else {
        listItems.innerHTML = `<div class='card'>
              <input type="text" class="input">
            </div> `;
      }
    };

    // mostrar spinner

    return setTimeout(_ => dados(lod), 3000);
  }

  // JS
  function loadData(delay) {
    const overlay = document.getElementById("overlay");

    // mostrar spinner
    overlay.classList.remove("hidden");

    console.log("dados carregados td");
    // simular carregamento (ex: AJAX)
    setTimeout(() => {
      overlay.classList.add("hidden");
      console.log("dados carregados");
    }, delay - 200);
  }
}

// Executar a função de inicialização
// desb();

// Adicionar listener ao menu mobile com verificação
const mobile = document.querySelector('[data-menu="mobile"]');
if (mobile) {
  mobile.addEventListener("click", function () {
    document.body.classList.toggle("sticky");
  });
}
