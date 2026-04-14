type Unidad = "cm" | "m" | "km";

function convertir(valor: number, de: Unidad, a: Unidad) {
    const equiv = { cm: 1, m: 100, km: 100000 };
    return (valor * equiv[de]) / equiv[a];
}


console.log("1km a metros:", convertir(1, "km", "m"));