"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function agrupar(transacciones) {
    const totales = { ingreso: 0, egreso: 0 };
    transacciones.forEach(t => {
        totales[t.tipo] += t.monto;
    });
    return totales;
}
const misTransacciones = [
    { monto: 300000, tipo: "ingreso", categoria: "Salario" },
    { monto: 50000, tipo: "ingreso", categoria: "Comision" },
    { monto: 180000, tipo: "egreso", categoria: "Arriendo" }
];
console.log(agrupar(misTransacciones));
//# sourceMappingURL=exercise2.js.map