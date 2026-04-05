const agendaOcupada = {
    "2026-04-10": 6 
};

function actualizarOpciones() {
    const tipo = document.getElementById("tipoTrabajo").value;
    const panel = document.getElementById("opciones-dinamicas");
    const materialSelect = document.getElementById("material");

    if (tipo === "") {
        panel.classList.add("hidden");
        return;
    }

    panel.classList.remove("hidden");
    materialSelect.innerHTML = "";

    let opciones = [];
    if (tipo === "Lamina") opciones = ["Papel Bond", "Cartulina Blanca", "Cartulina de Color"];
    else if (tipo === "Mapa" || tipo === "Dibujo") opciones = ["Hoja Carta", "Hoja Legal (Oficio)", "Doble Carta"];
    else if (tipo === "Triptico") opciones = ["Hoja Carta", "Cartulina"];
    else opciones = ["Tamaño Estándar", "Personalizado"];

    opciones.forEach(opt => {
        let el = document.createElement("option");
        el.value = opt;
        el.textContent = opt;
        materialSelect.appendChild(el);
    });
}

function validarFecha() {
    const fecha = document.getElementById("fechaEntrega").value;
    const alerta = document.getElementById("alerta-fecha");
    if (agendaOcupada[fecha] >= 6) {
        alerta.innerText = "- Cupos llenos para este día.";
        return false;
    } else {
        alerta.innerText = "- Fecha disponible";
        return true;
    }
}

function enviarPedido() {
    const nombre = document.getElementById("nombre").value;
    const tipo = document.getElementById("tipoTrabajo").value;
    const material = document.getElementById("material").value;
    const color = document.getElementById("color").value;
    const estilo = document.getElementById("estilo").value;
    const tema = document.getElementById("tema").value;
    const fecha = document.getElementById("fechaEntrega").value;
    const detalles = document.getElementById("detalles").value;
    const prioridad = document.getElementById("prioridad").checked ? "SI" : "No";

    if (!nombre || !fecha || !tema) {
        alert("Por favor completa Nombre, Tema y Fecha.");
        return;
    }

    if (!validarFecha()) return;

    const miNumero = "584248270056";

    const mensaje = "Hola Creativa Mente!" + "\n" +
        "Quiero realizar un pedido:" + "\n\n" +
        "- Cliente: " + nombre + "\n" +
        "- Trabajo: " + tipo + "\n" +
        "- Tema: " + tema + "\n" +
        "- Tamano/Papel: " + material + "\n" +
        "- Color Base: " + color + "\n" +
        "- Imagenes: " + estilo + "\n" +
        "- Fecha Entrega: " + fecha + "\n" +
        "- Prioridad: " + prioridad + "\n" +
        "- Notas: " + detalles + "\n\n" +
        "Entiendo que debo cancelar la mitad para agregar el pedido a la lista y la otra mitad al terminar.";

    const url = "https://wa.me/" + miNumero + "?text=" + encodeURIComponent(mensaje);
    window.open(url, "_blank");
}