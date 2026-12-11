export function crearSaludo(nombre) {
    return `¡Hola, ${nombre}! Bienvenido a DevOps Academy.`;
}

if (typeof document !== "undefined") {
    const mensaje = document.querySelector(".description");

    if (mensaje) {
        console.log(crearSaludo("Ruby"));
    }
}