function calcula_isr_resico(ingresos, retenciones) {
    let base = 0;
    let tasa = 0;

    if (ingresos <= 25000.0001) tasa = 0.01;
    else if (ingresos <= 50000.0001) tasa = 0.011;
    else if (ingresos <= 83333.34) tasa = 0.015;
    else if (ingresos <= 208333.34) tasa = 0.02;
    else if (ingresos <= 3500000.01) tasa = 0.025;

    base = ingresos * tasa;

    return {
        tasa: (tasa * 100).toFixed(2) + "%",
        isr: (base - retenciones).toFixed(2)
    };
}

function validarNumero(valor) {
    return /^[0-9]+([.,][0-9]+)?$/.test(valor);
}

document.addEventListener("DOMContentLoaded", function () {
    const calculateBtn = document.getElementById("calculate-btn");
    const clearBtn = document.getElementById("clear-btn");

    calculateBtn.addEventListener("click", async function () {
        const ingresos = document.getElementById("income").value.trim();
        const retenciones = document.getElementById("retenciones-isr").value.trim();
        const message = document.getElementById("resultado-mensaje");

        if (!validarNumero(ingresos) || !validarNumero(retenciones)) {
            message.textContent = "Error: Solo números válidos. Usa '.' o ',' para decimales.";
            message.style.color = "red";
            return;
        }

        const ingresosNum = parseFloat(ingresos.replace(",", "."));
        const retencionesNum = parseFloat(retenciones.replace(",", "."));
        const resultado = calcula_isr_resico(ingresosNum, retencionesNum);

        document.getElementById("tasa-isr").value = resultado.tasa;
        document.getElementById("isr-por-pagar").value = resultado.isr;

        try {
            const res = await fetch('https://calculadora-resico.onrender.com/guardar-calculo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ingresos: ingresosNum,
                    retenciones: retencionesNum,
                    tasa_aplicada: resultado.tasa,
                    isr: parseFloat(resultado.isr)
                })
            });

            const data = await res.json();

            if (res.ok) {
                console.log('✅ Guardado en DB:', data);
            } else {
                console.error('❌ Error en backend:', data);
                message.textContent = "Error al guardar el cálculo en la base de datos.";
                message.style.color = "red";
            }
        } catch (err) {
            console.error('❌ Error al conectar con el backend:', err);
            message.textContent = "No se pudo conectar con el servidor. Revisa la consola.";
            message.style.color = "red";
        }

        if (parseFloat(resultado.isr) <= 0) {
            message.textContent = "Sin ISR a pagar en el periodo. ¡Tus retenciones te ayudaron!";
            message.style.color = "green";
        } else if (!message.textContent.includes("Error")) {
            message.textContent = "";
        }
    });

    clearBtn.addEventListener("click", function () {
        document.getElementById("income").value = "";
        document.getElementById("retenciones-isr").value = "";
        document.getElementById("tasa-isr").value = "";
        document.getElementById("isr-por-pagar").value = "";
        document.getElementById("resultado-mensaje").textContent = "";
    });
});
