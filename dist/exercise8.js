"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const filtrarUsuarios = (u) => u.filter(user => user.edad >= 18 && user.activo && user.rol !== "visitante");
const listaUsuarios = [
    { nombre: "Carlos", edad: 20, activo: true, rol: "admin" },
    { nombre: "Alejandro", edad: 17, activo: true, rol: "editor" }
];
console.log("Usuarios aptos:", filtrarUsuarios(listaUsuarios));
//# sourceMappingURL=exercise8.js.map