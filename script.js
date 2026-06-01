function calcularSeccion() {
    // 1. Obtención de datos desde los inputs de la página
    const b = parseFloat(document.getElementById('base').value);
    const y = parseFloat(document.getElementById('tirante').value);
    const D = parseFloat(document.getElementById('diametro').value);
    const z = parseFloat(document.getElementById('talud').value); // Relación 0.8

    const r = D / 2; // Radio de la sección curva (0.75m)

    // Validar que el tirante no supere el diámetro del canal
    if (y > D) {
        alert("El tirante 'y' no puede ser mayor que el diámetro 'D' de la pared curva.");
        return;
    }

    // --- PARTE 1: RECTÁNGULO CENTRAL ---
    const A1 = b * y;
    const P1 = b;

    // --- PARTE 2: TRIÁNGULO IZQUIERDO (Regla de tres con Talud) ---
    // Si para 1m de altura -> z metros de base
    // Para 'y' metros de altura -> x = z * y
    const baseTriangulo = z * y; 
    const A2 = (baseTriangulo * y) / 2;
    const H = Math.sqrt(Math.pow(baseTriangulo, 2) + Math.pow(y, 2)); // Hipotenusa (Perímetro izquierdo)

    // --- PARTE 3: SECCIÓN CURVA DERECHA ---
    let A3 = 0;
    let arcoRadianes = 0;

    // Distancia vertical absoluta desde el centro del círculo al espejo de agua
    const h_c = Math.abs(y - r); 
    
    // Ángulo interno usando el coseno
    const theta = Math.acos(h_c / r);

    // Área del sector circular y del triángulo auxiliar
    const areaSector = 0.5 * theta * Math.pow(r, 2);
    const areaTrianguloAux = 0.5 * h_c * (r * Math.sin(theta));

    if (y <= r) {
        // Agua por debajo de la mitad del círculo
        A3 = areaSector - areaTrianguloAux;
        arcoRadianes = theta;
    } else {
        // Agua por encima de la mitad del círculo (Caso y = 1.10m, r = 0.75m)
        const areaSemicirculo = (Math.PI * Math.pow(r, 2)) / 2;
        A3 = areaSemicirculo - (areaSector - areaTrianguloAux);
        arcoRadianes = Math.PI - theta;
    }

    const P3 = r * arcoRadianes; // Longitud del arco mojado

    // --- TOTALES ---
    const areaTotal = A1 + A2 + A3;
    const perimetroTotal = H + P1 + P3;

    // 2. Mostrar los resultados en la interfaz web cambiando el texto
    document.getElementById('resA1').innerText = A1.toFixed(2);
    document.getElementById('resA2').innerText = A2.toFixed(2);
    document.getElementById('resA3').innerText = A3.toFixed(2);
    document.getElementById('resAT').innerText = areaTotal.toFixed(2);
    document.getElementById('resPm').innerText = perimetroTotal.toFixed(2);

    // Hacer visible el contenedor de resultados
    document.getElementById('resultados').style.display = 'block';
}