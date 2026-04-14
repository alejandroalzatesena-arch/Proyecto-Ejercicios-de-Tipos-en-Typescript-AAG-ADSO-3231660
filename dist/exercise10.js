"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function validarPago(p) {
    if (p.metodo === "tarjeta") {
        return p.numero.trim() !== "" && p.cvv > 0;
    }
    if (p.metodo === "transferencia") {
        return p.banco.trim() !== "" && p.cuenta.trim() !== "";
    }
    return true;
}
console.log("Tarjeta valida:", validarPago({ metodo: "tarjeta", numero: "1234-5678", cvv: 123 }));
console.log("Transferencia invalida:", validarPago({ metodo: "transferencia", banco: "", cuenta: "" }));
console.log("Efectivo siempre valido:", validarPago({ metodo: "efectivo" }));
//# sourceMappingURL=exercise10.js.map