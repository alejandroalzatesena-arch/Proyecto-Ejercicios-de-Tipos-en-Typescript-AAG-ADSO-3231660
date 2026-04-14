"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function contarCambios(historial) {
    let conteo = { nombre: 0, correo: 0, contraseña: 0 };
    historial.forEach(c => conteo[c]++);
    return conteo;
}
const cambios = ["nombre", "contraseña", "nombre"];
console.log("Resumen cambios:", contarCambios(cambios));
//# sourceMappingURL=exercise5.js.map