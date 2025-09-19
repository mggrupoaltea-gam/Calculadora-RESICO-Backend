function calcula_isr_resico(ingresos, retenciones) {
    let base = 0;
    let tasa = 0;

    if (ingresos <= 25000.0001) {
        tasa = 0.01;
    } else if (ingresos <= 50000.0001) {
        tasa = 0.011;
    } else if (ingresos <= 83333.34) {
        tasa = 0.015;
    } else if (ingresos <= 208333.34) {
        tasa = 0.02;
    } else if (ingresos <= 3500000.01) {
        tasa = 0.025;
    }

    base = ingresos * tasa;

    return {
        tasa: (tasa * 100).toFixed(2) + "%", 
        isr: (base - retenciones).toFixed(2)
    };
}

// Validar si el input es un número válido
function validarNumero(valor) {
    return /^[0-9]+([.,][0-9]+)?$/.test(valor);
}

// Función principal para calcular ISR
document.addEventListener("DOMContentLoaded", function () {
    const calculateBtn = document.getElementById("calculate-btn");
    const clearBtn = document.getElementById("clear-btn");

    calculateBtn.addEventListener("click", function () {
        const ingresos = document.getElementById("income").value.trim();
        const retenciones = document.getElementById("retenciones-isr").value.trim();
        const message = document.getElementById("resultado-mensaje");

        // Verificar si los valores son válidos
        if (!validarNumero(ingresos) || !validarNumero(retenciones)) {
            message.textContent = "Error: Asegurate de haber llenado todos los campos y haber ingresado solo números. Usa '.' o ',' para los decimales.";
            message.style.color = "red";
            return;
        }

        // Convertir a formato numérico
        const ingresosNum = parseFloat(ingresos.replace(",", "."));
        const retencionesNum = parseFloat(retenciones.replace(",", "."));

        // Calcular ISR
        const resultado = calcula_isr_resico(ingresosNum, retencionesNum);

        // Mostrar resultados
        document.getElementById("tasa-isr").value = resultado.tasa;
        document.getElementById("isr-por-pagar").value = resultado.isr;

        // Mostrar mensaje si el ISR es 0 o menor
        if (parseFloat(resultado.isr) <= 0) {
            message.textContent = "Sin ISR a pagar en el periodo. ¡Tus retenciones te ayudaron!";
            message.style.color = "green";
        } else {
            message.textContent = "";
        }
    });

    // Evento para limpiar los campos
    clearBtn.addEventListener("click", function () {
        document.getElementById("income").value = "";
        document.getElementById("retenciones-isr").value = "";
        document.getElementById("tasa-isr").value = "";
        document.getElementById("isr-por-pagar").value = "";
        document.getElementById("resultado-mensaje").textContent = "";
    });
});
