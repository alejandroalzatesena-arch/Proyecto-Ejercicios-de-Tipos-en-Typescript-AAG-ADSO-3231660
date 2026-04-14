type TipoCampo = "texto" | "numero" | "email";

interface Formulario {
    nombre: string;
    tipo: TipoCampo;
    valor: string | number;
}

function validarCampos(campos: Formulario[]): string[] {
    return campos
        .filter(c => 
            (c.tipo === "numero" && typeof c.valor !== "number") || 
            (c.tipo !== "numero" && typeof c.valor !== "string")
        )
        .map(c => c.nombre);
}

const formulario: Formulario[] = [
    { nombre: "Edad", tipo: "numero", valor: "22" },
    { nombre: "Nombre", tipo: "texto", valor: "Alejandro" }
];

console.log("Campos invalidos:", validarCampos(formulario));