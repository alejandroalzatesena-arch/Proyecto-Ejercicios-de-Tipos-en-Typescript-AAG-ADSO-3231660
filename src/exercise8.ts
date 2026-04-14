type RolUsuario = "admin" | "editor" | "visitante";

interface Usuario {
    nombre: string;
    edad: number;
    activo: boolean;
    rol: RolUsuario;
}

const filtrarUsuarios = (u: Usuario[]) => 
    u.filter(user => user.edad >= 18 && user.activo && user.rol !== "visitante");

const listaUsuarios: Usuario[] = [
    { nombre: "Carlos", edad: 20, activo: true, rol: "admin" },
    { nombre: "Alejandro", edad: 17, activo: true, rol: "editor" }
];

console.log("Usuarios aptos:", filtrarUsuarios(listaUsuarios));