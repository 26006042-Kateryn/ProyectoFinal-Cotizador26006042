// Proyecto Final - Cotizador Automático de Seguros TK-U

// Precio base del seguro
const precioBase = 2000;
let total = precioBase;

// Pedir edad del asegurado
let edadAsegurado = parseInt(prompt("Ingrese la edad del asegurado:"));

// Validar que sea mayor de edad
if (edadAsegurado < 18) {
    alert("No puede asegurarse porque es menor de edad.");
} else {
    // Recargo por edad del asegurado
    if (edadAsegurado >= 18 && edadAsegurado <= 24) {
        total += precioBase * 0.10;
    } else if (edadAsegurado >= 25 && edadAsegurado <= 49) {
        total += precioBase * 0.20;
    } else if (edadAsegurado >= 50) {
        total += precioBase * 0.30;
    }

    // Estado civil
    let estadoCivil = prompt("¿Está casado/a? (sí/no):").toLowerCase();

    if (estadoCivil === "sí" || estadoCivil === "si") {
        let edadConyuge = parseInt(prompt("Ingrese la edad del cónyuge:"));

        if (edadConyuge >= 18 && edadConyuge <= 24) {
            total += precioBase * 0.10;
        } else if (edadConyuge >= 25 && edadConyuge <= 49) {
            total += precioBase * 0.20;
        } else if (edadConyuge >= 50) {
            total += precioBase * 0.30;
        }
    }

    // Número de hijos
    let hijos = parseInt(prompt("Ingrese el número de hijos:"));
    if (hijos > 0) {
        total += hijos * precioBase * 0.20;
    }

    // Mostrar resultado final
    alert("El precio final de la cotización es: Q." + total);
}

