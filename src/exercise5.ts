type Cambio = "nombre" | "correo" | "contraseña";

function contarCambios(historial: Cambio[]) {
    let conteo = { nombre: 0, correo: 0, contraseña: 0 };
    historial.forEach(c => conteo[c]++);
    return conteo;
}


const cambios: Cambio[] = ["nombre", "contraseña", "nombre"];
console.log("Resumen cambios:", contarCambios(cambios));