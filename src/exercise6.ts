type CategoriaNota = "tareas" | "quices" | "examen";

interface Calificacion {
    estudianteId: number;
    materia: string;
    categoria: CategoriaNota;
    nota: number;
}

function promedioCategoria(notas: Calificacion[], estudianteId: number, categoria: CategoriaNota): number {
    const filtradas = notas.filter(n => n.estudianteId === estudianteId && n.categoria === categoria);

    if (filtradas.length === 0) {
        return 0;
    }

    let sumaTotal = 0;
    for (let i = 0; i < filtradas.length; i++) {
        const item = filtradas[i];
        
        
        if (item) {
            sumaTotal += item.nota;
        }
    }

    return sumaTotal / filtradas.length;
}

const misNotas: Calificacion[] = [
    { estudianteId: 1, materia: "Programación", categoria: "tareas", nota: 4.0 },
    { estudianteId: 1, materia: "Programación", categoria: "tareas", nota: 5.0 }
];

console.log("Promedio:", promedioCategoria(misNotas, 1, "tareas"));
