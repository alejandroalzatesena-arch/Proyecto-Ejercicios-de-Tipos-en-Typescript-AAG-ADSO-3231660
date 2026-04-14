"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function validarCampos(campos) {
    return campos
        .filter(c => (c.tipo === "numero" && typeof c.valor !== "number") ||
        (c.tipo !== "numero" && typeof c.valor !== "string"))
        .map(c => c.nombre);
}
const formulario = [
    { nombre: "Edad", tipo: "numero", valor: "22" },
    { nombre: "Nombre", tipo: "texto", valor: "Alejandro" }
];
console.log("Campos invalidos:", validarCampos(formulario));
//# sourceMappingURL=exercise4.js.map