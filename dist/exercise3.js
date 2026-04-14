"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function enviarNotificacion(n) {
    if (n.tipo === "email")
        return `Email enviado a ${n.correo}`;
    if (n.tipo === "sms")
        return `SMS enviado a ${n.telefono}`;
    return `Push enviado al dispositivo ${n.dispositivoId}`;
}
console.log(enviarNotificacion({ tipo: "email", correo: "alejoalzate@gmail.com" }));
//# sourceMappingURL=exercise3.js.map