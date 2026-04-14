type TipoTransaccion = "ingreso" | "egreso";

interface Transaccion { 
    monto: number;
    tipo: TipoTransaccion;
    categoria: string;
}

function agrupar(transacciones: Transaccion[]) {
    const totales = { ingreso: 0, egreso: 0 }; 

    transacciones.forEach(t => {
        totales[t.tipo] += t.monto;
    });

    return totales;
}

const misTransacciones: Transaccion[] = [
    { monto: 300000, tipo: "ingreso", categoria: "Salario" },
    { monto: 50000, tipo: "ingreso", categoria: "Comision" },
    { monto: 180000, tipo: "egreso", categoria: "Arriendo" }
];

console.log(agrupar(misTransacciones));