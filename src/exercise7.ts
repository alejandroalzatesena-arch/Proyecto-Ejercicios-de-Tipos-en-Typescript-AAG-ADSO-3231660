type CategoriaProducto = "alimentos" | "tecnologia" | "papeleria";

interface Producto {
    nombre: string;
    cantidad: number;
    categoria: CategoriaProducto;
}

function bajoStock(p: Producto): boolean {
    if (p.categoria === "alimentos") {
        return p.cantidad < 20;
    }
    if (p.categoria === "tecnologia") {
        return p.cantidad < 5;
    }
    return p.cantidad < 50;
}

const miProducto: Producto = { 
    nombre: "Pera", 
    cantidad: 10, 
    categoria: "alimentos" 
};

console.log("¿Bajo stock?:", bajoStock(miProducto));