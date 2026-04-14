"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function convertir(valor, de, a) {
    const equiv = { cm: 1, m: 100, km: 100000 };
    return (valor * equiv[de]) / equiv[a];
}
console.log("1km a metros:", convertir(1, "km", "m"));
//# sourceMappingURL=exercise9.js.map