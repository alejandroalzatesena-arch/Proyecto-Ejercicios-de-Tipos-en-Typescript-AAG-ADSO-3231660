type Notificacion =
    | { tipo: "email", correo: string }
    | { tipo: "sms", telefono: number }
    | { tipo: "push", dispositivoId: string };

function enviarNotificacion(n: Notificacion) {
    if (n.tipo === "email") return `Email enviado a ${n.correo}`;
    if (n.tipo === "sms") return `SMS enviado a ${n.telefono}`;
    return `Push enviado al dispositivo ${n.dispositivoId}`;
}

console.log(enviarNotificacion({ tipo: "email", correo: "alejoalzate@gmail.com" }));