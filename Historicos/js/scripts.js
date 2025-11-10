document.addEventListener("DOMContentLoaded", function() {

    fetch('data/Participacion.json')
         .then(response => response.json())
         .then(data=> {
            const ctx = document.getElementById('graficoBarrasParticipacion').getContext('2d');
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: data.map(item => item.Anno),
                    datasets: [{
                        label: 'Participacion en la Generacion Electrica',
                        data: data.map(item => item["Porcentaje Participacion"]),
                        backgroundColor: 'rgba(54, 162, 235, 0.6)',
                        borderColor: 'rgba(54, 162, 235, 1)',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive:true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'Porcentaje (%)'
                            }
                        },
                        x: {
                            title: {
                                display: true,
                                text: 'Año'
                            }
                        }
                    }
                }
            });
         });
    
    fetch('data/Proyectos.json')
        .then(response => response.json())
        .then(data => {
            const ctx = document.getElementById('graficoBarrasProyectos').getContext('2d');
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: data.map(item => item.Departamento),
                    datasets: [{
                        label: 'Principales Proyectos Solares Vigentes',
                        data: data.map(item => item["Numero Proyectos"]),
                        backgroundColor: 'rgba(75, 192, 192, 0.6)',
                        borderColor: 'rgba(75, 192, 192, 1)',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'Cantidad de Proyectos Vigentes'
                            }
                        },
                        x: {
                            title: {
                                display: true,
                                text: 'Departamentos'
                            }
                        }
                    }
                }
            });
        });
});