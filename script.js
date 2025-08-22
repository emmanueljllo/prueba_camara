const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const previewImg = document.getElementById("previewImg");
const btnFoto = document.getElementById("tomarFoto");
const btnGuardar = document.getElementById("guardar");
const registrosDiv = document.getElementById("registros");

let registros = JSON.parse(localStorage.getItem("registrosAseo")) || [];
let fotoActual = "";

navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(err => {
    alert("No se pudo acceder a la cámara: " + err);
  });

btnFoto.addEventListener("click", () => {
  const ctx = canvas.getContext("2d");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  fotoActual = canvas.toDataURL("image/png"); 
  previewImg.src = fotoActual;
});

btnGuardar.addEventListener("click", () => {
  const lugar = document.getElementById("lugar").value;
  const fecha = new Date().toLocaleString();

  if (!fotoActual) {
    alert("⚠️ Primero debes tomar una foto.");
    return;
  }

  const registro = { lugar, fecha, foto: fotoActual };
  registros.push(registro);
  localStorage.setItem("registrosAseo", JSON.stringify(registros));

  mostrarRegistros();

  previewImg.src = "";
  fotoActual = "";
});

function mostrarRegistros() {
  registrosDiv.innerHTML = "<h2>Historial de Registros</h2>";

  registros.forEach((r, index) => {
    const div = document.createElement("div");
    div.classList.add("registro");

    div.innerHTML = `
      <p><b>Lugar:</b> ${r.lugar}</p>
      <p><b>Fecha:</b> ${r.fecha}</p>
      <img src="${r.foto}" alt="foto de aseo">
      <button onclick="eliminarRegistro(${index})"> Eliminar</button>
    `;

    registrosDiv.appendChild(div);
  });
}

function eliminarRegistro(index) {
  if (confirm("¿Seguro que quieres eliminar este registro?")) {
    registros.splice(index, 1);
    localStorage.setItem("registrosAseo", JSON.stringify(registros));
    mostrarRegistros();
  }
}

mostrarRegistros();
