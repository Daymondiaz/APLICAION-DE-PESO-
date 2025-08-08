function calcularIMC() {
    // Obtener los valores ingresados por el usuario
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultado = document.getElementById('resultado');
    const recomendaciones = document.getElementById('recomendaciones');
    const imagenEstado = document.getElementById('imagenEstado');

    // Validar que los valores sean correctos
    if (!peso || !altura || peso <= 0 || altura <= 0) {
        resultado.textContent = "Por favor ingresa valores válidos.";
        resultado.style.color = "red";
        recomendaciones.textContent = "";
        imagenEstado.style.display = "none";
        return;
    }

    // Calcular el IMC
    const imc = peso / (altura * altura);
    let mensaje = `Tu IMC (Indice de Masa Corporal) es ${imc.toFixed(2)}. `;
    let consejo = "";

    // Evaluar IMC y generar mensaje y recomendaciones
    if (imc < 18.5) {
        mensaje += "Estás por debajo del peso ideal. Deberías subir de peso.";
        resultado.style.color = "orange";
        imagenEstado.src = "triste.png";
        imagenEstado.style.display = "block";
        consejo = `
            <ul>
                <li>Incluye más calorías saludables en tu dieta (frutos secos, aguacate, aceite de oliva).</li>
                <li>Aumenta el consumo de proteínas (carnes magras, huevos, legumbres).</li>
                <li>Realiza ejercicios de fuerza para ganar masa muscular.</li>
                <li>Come con regularidad: no saltes comidas.</li>
            </ul>
        `;
    } else if (imc >= 18.5 && imc <= 24.9) {
        mensaje += "¡Estás en tu peso ideal!";
        resultado.style.color = "green";
        imagenEstado.src = "feliz.png";
        imagenEstado.style.display = "block";
        consejo = `
            <ul>
                <li>Mantén una dieta equilibrada con frutas, verduras, proteínas y carbohidratos complejos.</li>
                <li>Realiza actividad física regularmente (al menos 150 min/semana).</li>
                <li>Evita el consumo excesivo de azúcares y alimentos ultraprocesados.</li>
            </ul>
        `;
    } else if (imc >= 25 && imc <= 29.9) {
        mensaje += "Tienes sobrepeso. Sería bueno bajar un poco de peso.";
        resultado.style.color = "orange";
        imagenEstado.src = "triste.png";
        imagenEstado.style.display = "block";
        consejo = `
            <ul>
                <li>Reduce el consumo de grasas saturadas y azúcares.</li>
                <li>Aumenta el consumo de frutas, verduras y fibra.</li>
                <li>Haz ejercicio cardiovascular (caminar, trotar, correr) al menos 30 min diarios.</li>
                <li>Bebe suficiente agua y evita bebidas azucaradas.</li>
            </ul>
        `;
    } else {
        mensaje += "Tienes obesidad. Es recomendable bajar de peso por tu salud.";
        resultado.style.color = "red";
        imagenEstado.src = "triste.png";  // ✅ Corregido aquí
        imagenEstado.style.display = "block";
        consejo = `
            <ul>
                <li>Consulta a un nutricionista para un plan personalizado.</li>
                <li>Reduce calorías de forma progresiva y saludable.</li>
                <li>Evita dietas extremas o productos milagrosos.</li>
                <li>Combina alimentación saludable con actividad física constante.</li>
            </ul>
        `;
    }

    // Mostrar resultados en pantalla
    resultado.textContent = mensaje;
    recomendaciones.innerHTML = "<h4>Recomendaciones nutricionales:</h4>" + consejo;
}
