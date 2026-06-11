// 🔐 PROTEGER LA PÁGINA
if(!localStorage.getItem("usuario")){
    window.location.href = "login.html";
}

// 📦 LISTA DE PEDIDOS
let pedidos = [];
let pinGenerado = null;
let total = 0;

// 📲 GENERAR PEDIDO
function generarPIN(producto) {

    pedidos.push(producto);
    if (producto === "Hamburguesa") {
    total += 12000;
    } else if (producto === "Sándwich") {
    total += 8000;
    } else if (producto === "Jugo Natural") {
    total += 5000;
    } else if (producto === "Café") {
    total += 3000;
    }

    document.getElementById("total").innerText = total;

    let lista = document.getElementById("listaPedidos");
    lista.innerHTML = "";

    pedidos.forEach(p => {
        let item = document.createElement("li");
        item.textContent = p;
        lista.appendChild(item);
    });

    // Generar PIN solo una vez
    if(!pinGenerado){
        pinGenerado = Math.floor(1000 + Math.random() * 9000);
    }

    document.getElementById("pin").innerText = pinGenerado;

    document.getElementById("mensaje").innerText =
        "✅ Pedido agregado. Tu PIN es: " + pinGenerado;
}

// 🚪 CERRAR SESIÓN
function logout(){
    localStorage.removeItem("usuario");
    window.location.href = "login.html";
}