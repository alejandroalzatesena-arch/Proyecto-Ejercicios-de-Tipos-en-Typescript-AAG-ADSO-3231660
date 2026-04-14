"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function bajoStock(p) {
    if (p.categoria === "alimentos") {
        return p.cantidad < 20;
    }
    if (p.categoria === "tecnologia") {
        return p.cantidad < 5;
    }
    return p.cantidad < 50;
}
const miProducto = {
    nombre: "Pera",
    cantidad: 10,
    categoria: "alimentos"
};
console.log("¿Bajo stock?:", bajoStock(miProducto));
//# sourceMappingURL=exercise7.js.map