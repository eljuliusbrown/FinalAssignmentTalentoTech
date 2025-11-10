document.getElementById('solarForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita el envío del formulario

    // Obtener valores del formulario
    const Estrato = parseFloat(document.getElementById('Estrato').value);
    const consumo = parseFloat(document.getElementById('consumo').value);
    const superficie = parseFloat(document.getElementById('superficie').value);
    // Validaciones básicas
    if (isNaN(Estrato)) {
        alert('Por favor, seleccione un Estrato.');
        return;
    }
    if (isNaN(consumo) || consumo <= 0) {
        alert('Por favor, ingrese un consumo energético válido.');
        return;
    }
    if (isNaN(superficie) || superficie <= 0) {
        alert('Por favor, ingrese una superficie válida.');
        return;
    }

    if (isNaN(Estrato) || Estrato > 6) {
        alert('Por favor ingrese un numero de estrato valido');
        return;
    }

    let precioKwh;
    switch (Estrato) {
        case 1:
            precioKwh = 840 - (840 * 0.6);
            break;
        case 2:
            precioKwh = 840 - (840 * 0.5);
            break;
        case 3:
            precioKwh = 840 - (840 * 0.15);
            break;
        case 4:
            precioKwh = 840;
            break;
        case 5:
            precioKwh = 840 * 1.2;
            break;
        case 6:
            precioKwh = 840 * 1.2;
        
                
    }




    const costoMensual = consumo * precioKwh;

    // Mostrar costo mensual
    document.getElementById('costoValue').innerText = costoMensual.toLocaleString();
    document.getElementById('costoMensual').style.display = 'block';

    // Datos de los paneles
    const produccionPorPanel = 40; // kWh por panel
    const precioPanel = 450000; // COP
    const dimensionesPanel = { largo: 2.278, ancho: 1.134 }; // en metros
    const areaPorPanel = dimensionesPanel.largo * dimensionesPanel.ancho; // m²

    // Calcular número de paneles necesarios para cubrir el consumo
    const panelesNecesariosConsumo = Math.ceil(consumo / produccionPorPanel);

    // Calcular número de paneles que caben en la superficie disponible
    const panelesPosiblesEspacio = Math.floor(superficie / areaPorPanel);

    // Número final de paneles a instalar
    const numPaneles = Math.min(panelesNecesariosConsumo, panelesPosiblesEspacio);
    // costo de inversor solar
    const invsolar = 1400000
    // instalacion y costos asociados
    const instalcostaso = 8000000

    // Verificar si es posible cubrir el consumo con el espacio disponible
    if (numPaneles < panelesNecesariosConsumo) {
        alert('La superficie disponible no es suficiente para cubrir todo su consumo energético. Se instalarán ' + numPaneles + ' paneles, cubriendo ' + (numPaneles * produccionPorPanel).toFixed(2) + ' kWh de su consumo.');
    }

    // Inversión total
    const inversionTotal = numPaneles * precioPanel + invsolar + instalcostaso;

    // Ahorro mensual
    const ahorroMensual = numPaneles * produccionPorPanel * precioKwh;

    // Tiempo para recuperar la inversión
    const tiempoRecuperacion = ahorroMensual > 0 ? Math.ceil(inversionTotal / ahorroMensual) : 'N/A';

    // Mostrar resultados
    document.getElementById('numPaneles').innerText = numPaneles;
    document.getElementById('inversionTotal').innerText = inversionTotal.toLocaleString();
    document.getElementById('ahorroMensual').innerText = ahorroMensual.toLocaleString();
    document.getElementById('tiempoRecuperacion').innerText = tiempoRecuperacion;

    document.getElementById('resultados').style.display = 'block';
});
