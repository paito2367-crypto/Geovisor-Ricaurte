const map = L.map('map').setView([5.35, -72.99], 12);
document.getElementById("Consulta-territorial").style.display = "block";
let marcadorConsulta=null;

const OpenStreetMap = L.tileLayer('https://{s}.tile.OpenStreetMap.org/{z}/{x}/{y}.png', 
    {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
    }
);

const Esri_WorldImagery = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    maxZoom: 19
    }
);

const EsriHibrido = L.layerGroup([
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', 
        {attribution: '&copy; Esri, Maxar, Earthstar Geographics'
        }
),
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        {attribution: '&copy; Esri'
        }
)
]);
OpenStreetMap.addTo(map);

let Vereda; 
fetch('datos/Vereda.geojson')
.then(response => response.json())
.then(data => {
    Vereda = L.geoJSON(data, {
        style: {
            color: 'black',
            weight: 10,
            opacity: 1,
            fillOpacity: 0,
        },

        onEachFeature: function (feature, layer) {
            layer.bindTooltip("Vereda Ricaurte", {
                permanent: true,
                direction: 'center',
                className: 'tooltip-vereda'
            });
        }
    }).addTo(map);
    map.fitBounds(Vereda.getBounds());
})
.catch(error => {
    console.error('Error al cargar el archivo Vereda:', error);
});

let RedDrenaje;
fetch('datos/RedDrenaje.geojson')
.then(response => response.json())
.then(data => {
    RedDrenaje = L.geoJSON(data, {
        style: {
            color: 'blue',
            weight: 2,
            opacity: 1,
        }
    });
})
.catch(error => {
    console.error('Error al cargar el archivo RedDrenaje:', error);
});

let Zonificacion;
fetch('datos/Zonificacion.geojson')
.then(response => response.json())
.then(data => {
    Zonificacion = L.geoJSON(data, {
        style: function (feature) {
            switch (feature.properties.Sensibilidad) {
                case 'Muy Alta':
                    return { color: 'red', weight: 1, fillColor: 'red', fillOpacity: 1.0 };
                case 'Alta':
                    return { color: 'orange', weight: 2, fillColor: 'orange', fillOpacity: 1.0 };
                case 'Moderada':
                    return { color: 'yellow', weight: 2, fillColor: 'yellow', fillOpacity: 1.0 };
                case 'Baja':
                    return { color: 'darkgreen', weight: 2, fillColor: 'darkgreen', fillOpacity: 1.0 };
                case 'Muy Baja':
                    return { color: 'lightgreen', weight: 2, fillColor: 'lightgreen', fillOpacity: 1.0 }; 
            
                default:
                    return { color: 'lightgray', weight: 2, fillColor: 'lightgray', fillOpacity: 10 };
                  }
        },
        onEachFeature: function (feature, layer) {
            layer.on('click', function (e) {
                document.getElementById('Consulta-territorial').style.display = 'none';
                L.DomEvent.stopPropagation(e);
                const Zonificacion = feature.properties.Sensibilidad;
                const categoriaInfo = encodeURIComponent(Zonificacion);
                const lat = e.latlng.lat.toFixed(5);
                const lng = e.latlng.lng.toFixed(5);
                layer.bindPopup(`
                    <div>
                    <h3> &#127807; Consulta Zonificación Ambiental</h3>
                    <b> Variable: </b> Sensibilidad Ambiental<br>
                   <b> Clasificación: </b> ${Zonificacion}
<button onclick="mostrarInfo('zonificacion', decodeURIComponent('${categoriaInfo}'))"
style="border:none;background:none;cursor:pointer;">ⓘ</button><br><br>
                    &#128205; <b> Ubicación: </b><br>
                    Latitud: ${lat}<br>
                    Longitud: ${lng}
                    </div>
                    `).openPopup(e.latlng);

                   });
            }
    });
})
.catch(error => {
    console.error('Error al cargar el archivo Zonificacion:', error);
});

let OfertaH; 
fetch('datos/OfertaH.geojson')
.then(response => response.json())
.then(data => {
    OfertaH = L.geoJSON(data, {
        style: function (feature) {
            switch (feature.properties.Categoria) {
                case 'Muy Alta':
                    return { color: 'rgb(156, 156, 156)', weight: 1, fillColor: 'rgb(156, 156, 156)', fillOpacity: 1 };
                case 'Alta':
                    return { color: 'rgb(190, 232, 255)', weight: 2, fillColor: 'rgb(190, 232, 255)', fillOpacity: 1 };
                case 'Moderada':
                    return { color: 'rgb(115, 178, 255)', weight: 2, fillColor: 'rgb(115, 178, 255)', fillOpacity: 1 };
                case 'Baja':
                    return { color: 'rgb(190, 232, 255)', weight: 2, fillColor: 'rgb(190, 232, 255)', fillOpacity: 0.5 };
                case 'Muy Baja':
                    return { color: 'rgb(156, 156, 156)', weight: 2, fillColor: 'rgb(156, 156, 156)', fillOpacity: 1 }; 
            
                default:
                    return { color: 'lightgray', weight: 2, fillColor: 'lightgray', fillOpacity: 1 };
            }
        },
        onEachFeature: function (feature, layer) {
            layer.on('click', function (e) {
                document.getElementById('Consulta-territorial').style.display = 'none';
                L.DomEvent.stopPropagation(e);
                const Categoria = feature.properties.Categoria;
                const categoriaInfo = encodeURIComponent(Categoria);
                const lat = e.latlng.lat.toFixed(5);
                const lng = e.latlng.lng.toFixed(5);
                layer.bindPopup(`
                    <div>
                    <h3> &#128166; Consulta Acumulación de flujo superficial</h3>
                    <b> Variable: </b> Acumulación de flujo<br>
                    <b> Clasificación: </b> ${Categoria}
                    <button onclick="mostrarInfo('Categoria', decodeURIComponent('${categoriaInfo}'))"
style="border:none;background:none;cursor:pointer;">ⓘ</button><br><br>
                    &#128205; <b> Ubicación: </b><br>
                    Latitud: ${lat}<br>
                    Longitud: ${lng}
                    </div>
                    `).openPopup(e.latlng);

                   });
            }
    });
})
.catch(error => {      
    console.error('Error al cargar el archivo OfertaH:', error);
});

let AptitudH;
fetch('datos/AptitudH.geojson')
.then(response => response.json())
.then(data => {
    AptitudH = L.geoJSON(data, {
        style: function (feature) {
            switch (feature.properties.Aptitud) {
                                case 'Muy Alta':
                    return { color: 'rgb(3, 9, 72)', weight: 2, fillColor: 'rgb(3, 9, 72)', fillOpacity: 1.0 };
                case 'Alta':
                    return { color: 'rgb(190, 232, 255)', weight: 2, fillColor: 'rgb(190, 232, 255)', fillOpacity: 1.0 };
                case 'Moderada':
                    return { color: 'rgb(115, 178, 255)', weight: 2, fillColor: 'rgb(115, 178, 255)', fillOpacity: 1.0 };
                case 'Baja':
                    return { color: 'rgb(0,112,255)', weight: 2, fillColor: 'rgb(0,112,255)', fillOpacity: 1.0 };
                         
                default:
                    return { color: 'lightgray', weight: 1, fillColor: 'lightgray', fillOpacity: 0.3 };
            }
        },
        onEachFeature: function (feature, layer) {
            layer.on('click', function (e) {
                document.getElementById('Consulta-territorial').style.display = 'none';
                L.DomEvent.stopPropagation(e);
                const aptitud = feature.properties.Aptitud;
                const categoriaInfo = encodeURIComponent(aptitud);
                const lat = e.latlng.lat.toFixed(5);
                const lng = e.latlng.lng.toFixed(5);
                layer.bindPopup(`
                    <div>
                    <h3> &#127758; Consulta Territorial</h3>
                    <b> Clasificación: </b> ${aptitud}
                    <button onclick="mostrarInfo('aptitud', decodeURIComponent('${categoriaInfo}'))"
style="border:none;background:none;cursor:pointer;">ⓘ</button><br><br>
                    &#128205 <b> Ubicación: </b><br>
                    Latitud: ${lat}<br>
                    Longitud: ${lng}
                    </div>
                    `).openPopup(e.latlng);

                   });
            }
    });
})
.catch(error => {
    console.error('Error al cargar el archivo AptitudH:', error);
});

let Cuenca;
fetch('datos/Cuenca.geojson')
.then(response => response.json())
.then(data => { 
    Cuenca = L.geoJSON(data, {
        style: {
            fillColor: 'RoyalBlue',
            color: 'Navy',
            weight: 2,
            fillOpacity: 0.4
        },
        onEachFeature: function (_feature, layer) {
            layer.bindTooltip("Cuenca del Río Lengupá", {
                permanent: true,
                direction: 'center',
                offset: [0,-40],
                className: 'tooltip-cuenca'
            });
        }
    });
})
.catch(error => {
    console.error('Error al cargar el archivo Cuenca:', error);
});

let Vias;
fetch('datos/Vias.geojson')
.then(response => response.json())
.then(data => {
    Vias = L.geoJSON(data, {
        style: function (feature) {
            switch (feature.properties.TIPO_VIA) {
                case 1:
                    return { color: 'FireBrick', weight: 5, opacity: 1  

                    };
                case 4:
                    return { color: 'Darkorange', weight: 4, opacity: 1 

                    };
                case 5:
                    return { color: 'Goldenrod', weight: 3, opacity: 1 

                    };        
                case 6:
                    return { color: 'Dimgray', weight: 2, opacity: 1 

                    };
                case 7:
                    return { color: 'Black', weight: 1, opacity: 1 

                    };
                default:
                    return { color: 'gray', weight: 1, opacity: 1 

                    };
            }
         },
        onEachFeature: function (feature, layer) {
            layer.on('click', function (e) {
                document.getElementById('Consulta-territorial').style.display = 'none';
                L.DomEvent.stopPropagation(e);
                const TipoVia = feature.properties.TipoVia;
                const lat = e.latlng.lat.toFixed(5);
                const lng = e.latlng.lng.toFixed(5);
                layer.bindPopup(`
                    <div>
                    <h3> &#128739; Consulta Red Vial</h3>
                    <b> Variable: </b> Tipo de Vía<br>
                    <b> Clasificación: </b> ${TipoVia}<br></br>
                    &#128205 <b> Ubicación: </b><br>
                    Latitud: ${lat}<br>
                    Longitud: ${lng}
                    </div>
                    `).openPopup(e.latlng);

                   });
            }
    });
})
.catch(error => {
    console.error('Error al cargar el archivo Vias:', error);
});

let Distancia;
fetch('datos/Distancia.geojson')
.then(response => response.json())
.then(data => {
    Distancia = L.geoJSON(data, {
        style: function (feature) {
            switch (feature.properties.Categoria) {
                 case 'Muy Alta':
                    return { color: 'rgb(0, 77, 168)', weight: 0.3, fillColor: 'rgb(0, 77, 168)', fillOpacity: 0.9 };
                case 'Alta':
                    return { color: 'rgb(0, 112, 255)', weight: 0.3, fillColor: 'rgb(0, 112, 255)', fillOpacity: 0.9 };
                case 'Moderada':
                    return { color: 'rgb(115, 178, 255)', weight: 0.3, fillColor: 'rgb(115, 178, 255)', fillOpacity: 0.9 };
                case 'Baja':
                    return { color: 'rgb(190, 232, 255)', weight: 0.3, fillColor: 'rgb(190, 232, 255)', fillOpacity: 0.9 };
                           
                default:
                    return { color: 'lightgray', weight: 1, fillColor: 'lightgray', fillOpacity: 0.3 };
            }
         },
        onEachFeature: function (feature, layer) {
            layer.on('click', function (e) {
                document.getElementById('Consulta-territorial').style.display = 'none';
                L.DomEvent.stopPropagation(e);
             const Distancia = feature.properties.Categoria;
const categoriaInfo = encodeURIComponent(Distancia);

const lat = e.latlng.lat.toFixed(5);
const lng = e.latlng.lng.toFixed(5);

layer.bindPopup(`
    <div>
        <h3>📏 Consulta Distancia a la Red de Drenaje</h3>

        <b>Variable:</b> Distancia drenajes superficiales<br>

        <b>Clasificación:</b> ${Distancia}
        <button onclick="mostrarInfo('distancia', decodeURIComponent('${categoriaInfo}'))"
            style="border:none;background:none;cursor:pointer;">
            ⓘ
        </button>
        <br><br>

        📍 <b>Ubicación:</b><br>
        Latitud: ${lat}<br>
        Longitud: ${lng}
    </div>
`).openPopup(e.latlng);

                   });
            }
    });
})
.catch(error => {
    console.error('Error al cargar el archivo Distancia:', error);
});

let Demografia;
fetch('datos/Demografia.geojson')
.then(response => response.json())
.then(data => {
    Demografia = L.geoJSON(data, {
        style: function (feature) {
            switch (feature.properties.Descripcion) {
                 case 'Área Urbana':
                    return { color: 'rgb(255, 0, 208)', weight: 0.3, fillColor: 'rgb(255, 0, 208)', fillOpacity: 0.7 };
                case 'Área Rural':
                    return { color: 'rgb(225, 0, 255)', weight: 0.3, fillColor: 'rgb(225, 0, 255)', fillOpacity: 0.5 };
                case 'Sin Información':
                    return { color: 'hsl(60, 1%, 52%)', weight: 0.3, fillColor: 'hsl(60, 1%, 52%)', fillOpacity: 1 };
                                           
                default:
                    return { color: 'lightgray', weight: 1, fillColor: 'lightgray', fillOpacity: 0.3 };
            }
         },
        onEachFeature: function (feature, layer) {
            layer.on('click', function (e) {
                document.getElementById('Consulta-territorial').style.display = 'none';
                L.DomEvent.stopPropagation(e);
                const Demografia = feature.properties.Descripcion;
                const lat = e.latlng.lat.toFixed(5);
                const lng = e.latlng.lng.toFixed(5);
                layer.bindPopup(`
                    <div>
                    <h3> &#128101; Consulta Demográfica</h3>
                    <b> Variable: </b> Distribución de la Población<br>
                    <b> Clasificación: </b> ${Demografia}<br></br>
                    &#128205 <b> Ubicación: </b><br>
                    Latitud: ${lat}<br>
                    Longitud: ${lng}
                    </div>
                    `).openPopup(e.latlng);

                   });
            }
    });
})
.catch(error => {
    console.error('Error al cargar el archivo Demografia:', error);
});

let mapaBase = {
    "OpenStreetMap": OpenStreetMap,
    "Esri_WorldImagery": Esri_WorldImagery,
    "EsriHibrido": EsriHibrido
};

L.control.layers(mapaBase, null, {
    position: 'topleft'
}).addTo(map);

L.control.scale({ 
    position: 'bottomleft',
    imperial: false,
 }).addTo(map);

 const Coordenadas = L.control({ 
    position: 'bottomleft'
 });

 Coordenadas.onAdd = function () {
    this._div = L.DomUtil.create('div', 'Coordenadas');
    this._div.innerHTML = 'Mueve el cursor para consultar las coordenadas';
    return this._div;
 };
 Coordenadas.update = function (latlng) {

    this._div.innerHTML = 
    "Coordenadas<br>" + 
    "Latitud: " + latlng.lat.toFixed(5) + "<br>" +
    "Longitud: " + latlng.lng.toFixed(5);
 };

Coordenadas.addTo(map);
map.on('mousemove', function (e) {
    Coordenadas.update(e.latlng);
 }); 

 function mostrarSoloCapa(capa) {
    document.getElementById('consulta-ia').style.display = 'none';
    if (!capa) {
        console.error('La capa no está definida.');
        return;
    }
    console.log("función activa");
    console.log(capa);
    [AptitudH, OfertaH, Distancia, RedDrenaje, Vias, Cuenca, Zonificacion, Demografia]
    .filter(c=> c)
    .forEach(function(c){
        if(map.hasLayer(c)){
            map.removeLayer(c);
        }
    });
    map.addLayer(capa);
        if(capa === Zonificacion ){
        document.getElementById ("Convenciones").style.display ="block";
        document.getElementById ("convgeneral").style.display ="block";
        document.getElementById ("ConOferta").style.display ="none";
        document.getElementById ("conDistancia").style.display ="none";
        document.getElementById ("conVias").style.display ="none";
        document.getElementById ("conAptitud").style.display ="none";
        document.getElementById ("conDemografia").style.display ="none";

        }
        
        else if (capa === AptitudH){
        document.getElementById("Convenciones").style.display ="block";
        document.getElementById ("convgeneral").style.display ="none";
        document.getElementById ("ConOferta").style.display ="none";
        document.getElementById ("conDistancia").style.display ="none";
        document.getElementById ("conVias").style.display ="none";
        document.getElementById ("conAptitud").style.display ="block";
        document.getElementById ("conDemografia").style.display ="none";
        }   

        else if (capa === OfertaH){
        document.getElementById("Convenciones").style.display ="block";
        document.getElementById ("convgeneral").style.display ="none";
        document.getElementById ("ConOferta").style.display ="block";
        document.getElementById ("conDistancia").style.display ="none";
        document.getElementById ("conVias").style.display ="none";
        document.getElementById ("conAptitud").style.display ="none";
        document.getElementById ("conDemografia").style.display ="none";
        }

        else if (capa === Distancia){
        document.getElementById("Convenciones").style.display ="block";
        document.getElementById ("convgeneral").style.display ="none";
        document.getElementById ("ConOferta").style.display ="none";
        document.getElementById ("conDistancia").style.display ="block";
        document.getElementById ("conVias").style.display ="none";
        document.getElementById ("conAptitud").style.display ="none";
        document.getElementById ("conDemografia").style.display ="none";
        }

        else if (capa === Vias){
        document.getElementById("Convenciones").style.display ="block";
        document.getElementById ("convgeneral").style.display ="none";
        document.getElementById ("ConOferta").style.display ="none";
        document.getElementById ("conDistancia").style.display ="none";
        document.getElementById ("conVias").style.display ="block";
        document.getElementById ("conAptitud").style.display ="none";
        document.getElementById ("conDemografia").style.display ="none";
        }

        else if (capa === Demografia){
        document.getElementById("Convenciones").style.display ="block";
        document.getElementById ("convgeneral").style.display ="none";
        document.getElementById ("ConOferta").style.display ="none";
        document.getElementById ("conDistancia").style.display ="none";
        document.getElementById ("conVias").style.display ="none";
        document.getElementById ("conAptitud").style.display ="none";
        document.getElementById ("conDemografia").style.display ="block";
        }
    

        else{
        document.getElementById ("Convenciones").style.display ="none";    
        }
        
}

document.getElementById('checkAptitudH').onclick = function () {
    mostrarSoloCapa(AptitudH);
}   
document.getElementById('checkOfertaH').onclick = function () {
    mostrarSoloCapa(OfertaH);
}
document.getElementById('checkDistancia').onclick = function () {
    mostrarSoloCapa(Distancia);
}  
document.getElementById('checkRedDrenaje').onclick = function () {
    mostrarSoloCapa(RedDrenaje);
}
document.getElementById('checkVereda').onclick = function () {
    mostrarSoloCapa(Vereda);
}
document.getElementById('checkVias').onclick = function () {
    mostrarSoloCapa(Vias);
}
document.getElementById('checkCuenca').onclick = function () {
    mostrarSoloCapa(Cuenca);
}
document.getElementById('checkZonificacion').onclick = function () {
    mostrarSoloCapa(Zonificacion);
}
document.getElementById('checkDemografia').onclick = function () {
    mostrarSoloCapa(Demografia);
}
const botonCapas = document.getElementById("btnCapas");
const contenidoCapas = document.getElementById("contenido-capas");

botonCapas.addEventListener("click", function () {

    if (contenidoCapas.style.display === "none" || contenidoCapas.style.display === "") {
        contenidoCapas.style.display = "block";
        botonCapas.textContent = "▲";
    } else {
        contenidoCapas.style.display = "none";
        botonCapas.textContent = "▼";
    }

});

if (Vereda && map.hasLayer(Vereda)) {
    Vereda.bringToFront();
}

function consultarCapa(latlng, capa, campo) {
    let resultado = "Sin Información";
    if (!capa) return resultado;
    const punto = turf.point ([latlng.lng, latlng.lat
    ]);
    capa.eachLayer(function (layer) {
        if (!layer.feature) return;
        try {
            const dentro = turf.booleanPointInPolygon(
            punto, layer.feature);
            if (dentro) {
                resultado = layer.feature.properties[campo];
            }
        } catch (error) {
            console.error("Error al consultar la capa:", error);
        }
    });
    return resultado;
}

function valorCategoria(valor) {
    if (!valor) return 0;

    valor = valor.toString().trim().toLowerCase();

    if (valor === "muy alta") return 5;
    if (valor === "alta") return 4;
    if (valor === "moderada") return 3;
    if (valor === "baja") return 2;
    if (valor === "muy baja") return 1;

    return 0;
}
map.on('click', function (e) {
    let dentroAreaEstudio = false;
   
    const punto = turf.point ([
        e.latlng.lng,
        e.latlng.lat
    ]);

    Vereda.eachLayer(function(layer){ 
        if (layer.feature && layer.feature.geometry){
            try{
                if(turf.booleanPointInPolygon(
                    punto,
                    layer.feature
                )){
                    dentroAreaEstudio = true;
                }
            } catch (error) {
                console.error("Error verificando area de estudio:", 
                    error
                );
            }
        }
    });
    if (!dentroAreaEstudio){
        document.getElementById('Consulta-territorial').style.display = 'none';
        return;
    }
  if (marcadorConsulta) {
    map.removeLayer(marcadorConsulta);
}

const iconoVerde = L.icon({
    iconUrl: 'https://maps.google.com/mapfiles/ms/icons/green-dot.png',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

marcadorConsulta = L.marker(e.latlng, {
    icon: iconoVerde
}).addTo(map); 
   
    
    //Si esta dentro del area//

    
    document.getElementById('Consulta-territorial').style.display = 'block';
    document.getElementById('consulta-ia').style.display = 'none';

    //Consultar capas//
    const resultadoZonificacion = consultarCapa(e.latlng, Zonificacion, 'Sensibilidad');
    const resultadoOfertaH = consultarCapa(e.latlng, OfertaH, 'Categoria');
    const resultadoAptitudH = consultarCapa(e.latlng, AptitudH, 'Aptitud');
    const resultadoDistancia = consultarCapa(e.latlng, Distancia, 'Categoria');
    const resultadoDemografia = consultarCapa(e.latlng, Demografia, 'Descripcion'

    );

    //Convertir categorias a valores//
    const pZonificacion =valorCategoria(resultadoZonificacion);
    const pOfertaH =valorCategoria(resultadoOfertaH);
    const pAptitudH =valorCategoria(resultadoAptitudH);
    const pDistancia =valorCategoria(resultadoDistancia);

    

    //Calcular indice//
    const indice = pAptitudH;

    //Determinar prioridad//
    let prioridad;
    if (indice >= 4.5){
    prioridad = "Muy Alta";
    } else if (indice >= 3.5){
    prioridad = "Alta"
   } else if (indice >= 2.5){
    prioridad = "Moderada"
    } else if (indice >= 1.5){
    prioridad = "Baja"
    } else {
    prioridad = "Muy Baja" 
}


window.resultadoConsultaIA = {
    prioridad: prioridad
}

let colorPrioridad;
if (prioridad === "Muy Alta"){
    colorPrioridad = "#006400";
} else if(prioridad === "Alta"){
    colorPrioridad = "#228B22"; 
} else if(prioridad === "Moderada"){
    colorPrioridad = "#FFD700"; 
} else if(prioridad === "Baja"){
    colorPrioridad = "#FFA500"; 
} else {
    colorPrioridad = "#D32F1F"
}




    //Diagnostico y recomeciones//
    let diagnostico;
    let recomendacion;

    if (prioridad === "Muy Alta"){
    diagnostico = "Zona con condiciones muy favorables para el aprovechamiento del recurso hídrico"
    recomendacion = "Se recomienda dar prioridad a esta zona para análisis de abastecimiento de acueducto rural"
    } else if (prioridad === "Alta"){
    diagnostico = "Zona con condiciones favorables para abastecimiento de agua"
    recomendacion = "Se recomienda complementar con estudios técnicos"
    }else if (prioridad === "Moderada"){
    diagnostico = "Zona con algunas condiciones limitadas para abastecimiento hídrico"
    recomendacion = "Se recomienda analizar detalladamente esta zona, antes de ser utilizada para aprovechamiento del recurso hídrico"
    } else {
    diagnostico = "Las condiciones de la zona limitan el aprovechamiento hídrico"
    recomendacion = "Se recomienda utilizar otras zonas con mejores condiciones"
    }

    //Advertencia por sensibilidad ambiental//
let advertencia = "";

if (pZonificacion === 5) {
    advertencia = "La zona presenta muy alta sensibilidad ambiental. Se requiere especial precaución y evaluación ambiental antes de contemplar cualquier intervención.";
} else if (pZonificacion === 4) {
    advertencia = "La zona presenta alta sensibilidad ambiental. Se deben evaluar las posibles restricciones ambientales antes de contemplar su aprovechamiento.";
}


    

    window.resultadoConsultaIA = {
    prioridad: prioridad,
    diagnostico: diagnostico,
    advertencia: advertencia,
    recomendacion: recomendacion
};

    
    //Mostrar resultado//
  
    
    
    
    document.getElementById('consulta').innerHTML = `
        <p>&#127807; <b> Zonificación Ambiental: </b> ${resultadoZonificacion}</p>
        <p>&#128166; <b> Acumulación de Flujo: </b> ${resultadoOfertaH}</p>
        <p>&#127758; <b> Aptitud Territorial: </b> ${resultadoAptitudH}</p>
        <p>&#128167; <b> Distancia a la Red de Drenaje: </b> ${resultadoDistancia}</p>
        <p>&#128101; <b> Distribución de la Población: </b> ${resultadoDemografia}</p>

    <hr>
    `;
});

const botonIA = document.getElementById('boton-ia');
const consultaIA = document.getElementById('consulta-ia');
const resultadoIA = document.getElementById('resultado-ia');
const cerrarIA = document.getElementById('cerrar-ia');

botonIA.onclick = function () {
    consultaIA.style.display = 'block';

    resultadoIA.innerHTML = `

<p style="text-align:center;">
    ⭐ <b>PRIORIDAD PARA ABASTECIMIENTO HÍDRICO</b>
</p>

<p style="text-align:center; font-size:18px;">
    <b style="
        color: ${
            window.resultadoConsultaIA.prioridad === "Muy Alta" ? "red" :
            window.resultadoConsultaIA.prioridad === "Alta" ? "orange" :
            window.resultadoConsultaIA.prioridad === "Moderada" ? "#d4a017" :
            window.resultadoConsultaIA.prioridad === "Baja" ? "green" :
            "gray"
        };
    ">
        ${window.resultadoConsultaIA.prioridad.toUpperCase()}
    </b>
</p>

<p>
    
    ${
        window.resultadoConsultaIA.prioridad === "Muy Alta"
        ? "El área presenta condiciones muy favorables para el abastecimiento hídrico de acueductos rurales."
        : window.resultadoConsultaIA.prioridad === "Alta"
        ? "El área presenta condiciones favorables para el de abastecimiento hídrico de acueductos rurales."
        : window.resultadoConsultaIA.prioridad === "Moderada"
        ? "El área presenta condiciones aceptables para procesos de abastecimiento hídrico rural."
        : window.resultadoConsultaIA.prioridad === "Baja"
        ? "El área presenta condiciones limitadas para el abastecimiento hídrico de acueductos rurales."
        : "El área no presenta condiciones adecuadas para el abastecimiento hídrico de acueductos rurales."
    }
</p>
        

        <p>
    <span style="display: block; text-align: center;">
        📋 <b>DIAGNÓSTICO:</b>
    </span>
    ${window.resultadoConsultaIA.diagnostico}
</p>
${
    window.resultadoConsultaIA.advertencia
    ? `
    <p style="color:#b45309; background:#fff3cd; padding:8px; border-radius:6px;">
        <b>⚠️ ADVERTENCIA AMBIENTAL:</b><br>
        ${window.resultadoConsultaIA.advertencia}
    </p>
    `
    : ""
}
<p>
    <span style="display: block; text-align: center;">
        💡 <b>RECOMENDACIÓN:</b>
    </span>
    ${window.resultadoConsultaIA.recomendacion}
</p>

    `;
};
cerrarIA.addEventListener('click', function () {
    consultaIA.style.display = 'none';
});




const consultaControl = L.control({ position: 'topleft' });
consultaControl.onAdd = function (map) {
    return document.getElementById('Consulta-territorial');
};
consultaControl.addTo(map);
const consulta = document.getElementById('Consulta-territorial');
L.DomEvent.disableClickPropagation(consulta);
L.DomEvent.disableScrollPropagation(consulta);
document.querySelectorAll('#contenido-capas input[type="checkbox"]').forEach(function (checkbox) {

    checkbox.addEventListener('change', function () {

        // Cerrar consulta territorial
        document.getElementById('Consulta-territorial').style.display = 'none';

        // Cerrar interpretación de resultados
        document.getElementById('consulta-ia').style.display = 'none';

        // Si se selecciona una capa, desmarcar las demás
        if (this.checked) {
            document.querySelectorAll('#contenido-capas input[type="checkbox"]').forEach(function (otraCheckbox) {
                if (otraCheckbox !== checkbox) {
                    otraCheckbox.checked = false;
                }
            });
        }

        // Eliminar marcador de consulta
        if (marcadorConsulta) {
            map.removeLayer(marcadorConsulta);
            marcadorConsulta = null;
        }

    });

});

//Funcion Red Drenaje// 
function mostrarInfo(tipo, categoria) {

    if (tipo === 'distancia') {

        if (categoria === 'Alta') {
            alert('Alta: Indica una distancia cercana a la red de drenaje superficial.');
        }

        else if (categoria === 'Muy Alta') {
            alert('Muy Alta: Indica una distancia muy cercana a la red de drenaje superficial.');
        }

        else if (categoria === 'Moderada') {
            alert('Moderada: Indica una distancia moderada a la red de drenaje superficial.');
        }

        else if (categoria === 'Baja') {
            alert('Baja: Indica una distancia lejana a la red de drenaje superficial.');
        }

        else if (categoria === 'Muy Baja') {
            alert('Muy Baja: Indica una distancia muy lejana a la red de drenaje superficial.');
        }

        else {
            alert('Categoría: ' + categoria);
        }

    }

           //Oferta hídrica//

   if (tipo === 'Categoria') {

    if (categoria === 'Muy Alta') {
        alert('Muy Alta: Áreas con muy alta acumulación de flujo superficial y mayor concetración de aguas arriba.');
    }

    else if (categoria === 'Alta') {
        alert('Alta: Áreas con alta acumulación de flujo superficial y alta concetración de aguas arriba.');
    }

    else if (categoria === 'Moderada') {
        alert('Moderada: Áreas con acumulación intermedia de flujo superficial y concentración moderada aguas arriba.');
    }

    else if (categoria === 'Baja') {
        alert('Baja: Áreas con baja acumulación de flujo superficial y concentración limitada aguas arriba.');
    }

    else if (categoria === 'Muy Baja') {
        alert('Muy Baja: Áreas con muy baja acumulación de flujo superficial');
    }

    else {
        alert('Categoría: ' + categoria);
    } 
    
    }
    
       //Aptitud//

   if (tipo === 'aptitud') {

    if (categoria === 'Muy Alta') {
        alert('Muy Alta: Áreas con condiciones óptimas para la protección y aprovechamiento del recurso hídrico y de importancia para la sostenibilidad ambiental y el abastecimiento de acueductos rurales.');
    }

    else if (categoria === 'Alta') {
        alert('Alta: Áreas que contribuyen de manera significativa en la protección del recurso hídrico y tienen condiciones favorables de conservación ambiental ');
    }

    else if (categoria === 'Moderada') {
        alert('Moderada: Áreas que presentan condiciones limitadas para el aprovechamiento del recurso hídrico');
    }

    else if (categoria === 'Baja') {
        alert('Baja: Áreas con bajas condiciones para el abastecimiento de agua para acueductos rurales');
    }

    else if (categoria === 'Muy Baja') {
        alert('Muy Baja: Áreas sin potencial hídrico para abastecimiento de acueductos rurales');
    }

    else {
        alert('Categoría: ' + categoria);
    } 
    
    }

     //Zonificacion//
    if (tipo === 'zonificacion') {

    if (categoria === 'Muy Alta') {
        alert('Muy Alta: Áreas con óptimas condiciones para la protección del recurso hídrico y de importancia para la sostenibilidad ambiental y el abastecimiento de acueductos rurales.');
    }

    else if (categoria === 'Alta') {
        alert('Alta: Áreas que contribuyen de manera significativa en la protección del recurso hídrico y tienen condiciones favorables de conservación ambiental ');
    }

    else if (categoria === 'Moderada') {
        alert('Moderada: Áreas que requieren medidas de manejo para contribuir en la protección del recurso hídrico ');
    }

    else if (categoria === 'Baja') {
        alert('Baja: Áreas que presentan condiciones de baja importancia ambiental para la conservación de fuentes hídricas');
    }

    else if (categoria === 'Muy Baja') {
        alert('Muy Baja: Áreas con baja contribución para la protección del recurso hídrico');
    }

    else {
        alert('Categoría: ' + categoria);
    }


    }
    }

    // Abrir ventana de información de las capas
document.getElementById("btnInformacionCapas").addEventListener("click", function() {
    document.getElementById("ventanaMetadatos").style.display = "block";
});

// Cerrar ventana de información de las capas
document.getElementById("cerrarMetadatos").addEventListener("click", function() {
    document.getElementById("ventanaMetadatos").style.display = "none";
});

// Información descriptiva de las capas
const metadatosCapas = {

    aptitud: {
        nombre: "Aptitud Territorial",
        fuente: "Elaboración propia mediante evaluación multicriterio y superposición ponderada de variables territoriales.",
        formato: "GeoJSON",
        sistema: "WGS 84 - EPSG:4326",
        procesamiento: "Evaluación multicriterio mediante superposición ponderada. Variables: zonificación ambiental (30%), acumulación de flujo(50%) y distancia a la red de drenaje (20%).",
        descripcion: "Representa la aptitud territorial para contribuir en la planificación de acueductos rurales.",
        limitaciones: "Es un resultado de modelación espacial y no sustituye los estudios técnicos de captación, disponibilidad y calidad del agua."
    },

    zonificacion: {
        nombre: "Zonificación Ambiental",
        fuente: "Elaboración propia. Insumos: IDEAM – Clasificación climática de Caldas-Lang (2014); IGAC – Mapa de Coberturas de la Tierra, adaptación CORINE Land Cover (2018), escala 1:100.000; información de suelos del IGAC y pendientes derivadas del DEM ALOS PALSAR.",
        formato: "GeoJSON",
        sistema: "WGS 84 - EPSG:4326",
        procesamiento: "Evaluación multicriterio de variables físicas, bióticas y socioeconómicas.",
        descripcion: "Representa los niveles de sensibilidad ambiental del territorio.",
        limitaciones: "La clasificación depende de la información temática disponible y de los criterios de ponderación adoptados por el investigador."
    },

    cuenca: {
        nombre: "Cuenca hidrográfica",
        fuente: "IDEAM – Zonificación Hidrográfica de Colombia, 2022.",
        formato: "GeoJSON",
        sistema: "WGS 84 - EPSG:4326",
        procesamiento: "Delimitación de la unidad hidrográfica.",
        descripcion: "Representa la unidad hidrográfica asociada al área de estudio.",
        limitaciones: "La delimitación corresponde a la escala y resolución de los datos utilizados."
    },

    oferta: {
        nombre: "Acumulación de Flujo",
        fuente: "Modelo Digital de Elevación ALOS PALSAR, resolución espacial de 12.5 m",
        formato: "GeoJSON",
        sistema: "WGS 84 - EPSG:4326",
        procesamiento: "Análisis hidrológico mediante corrección del DEM, dirección y acumulación de flujo, con umbral de extracción de 1000 celdas.",
        descripcion: "Representa la acumulación del flujo superficial y permite identificar zonas de concentración potencial de escorrentía.",
        limitaciones: "Es un resultado derivado del modelo del terreno; no constituye un inventario de fuentes hídricas ni una medición directa de caudales."
    },

    distancia: {
        nombre: "Distancia a la Red de Drenaje",
        fuente: "Elaboración propia mediante análisis de distancia euclidiana a partir de la red de drenaje",
        formato: "GeoJSON",
        sistema: "WGS 84 - EPSG:4326",
        procesamiento: "Análisis de distancia euclidiana respecto a la red de drenaje.",
        descripcion: "Representa la proximidad espacial de las áreas del territorio a la red de drenaje.",
        limitaciones: "La proximidad espacial no garantiza disponibilidad, calidad ni accesibilidad del recurso hídrico."
    },

    drenaje: {
        nombre: "Red de Drenaje",
        fuente: "Elaboración propia a partir del DEM ALOS PALSAR, resolución espacial de 12,5 m",
        formato: "GeoJSON",
        sistema: "WGS 84 - EPSG:4326",
        procesamiento: "Se obtuvo mediante análisis de LA dirección y acumulación de flujo.",
        descripcion: "Representa los drenajes superficiales identificados mediante modelación hidrológica.",
        limitaciones: "La red de drenaje se obtuvo a partir del modelo digital de elevación y requieren verificación en campo."
    },

    demografia: {
        nombre: "Distribución de la Población",
        fuente: "DANE – Censo Nacional de Población y Vivienda 2018 y Marco Geoestadístico Nacional",
        formato: "GeoJSON",
        sistema: "WGS 84 - EPSG:4326",
        procesamiento: "Análisis de la información cartográfica por unidad espacial censal.",
        descripcion: "Representa la distribución de la población por unidad censal (rural y urbana).",
        limitaciones: "La información corresponde a unidades censales y no permite localizar individualmente las viviendas."
    },

    vias: {
        nombre: "Red Vial",
        fuente: "Cartografía Básica Vectorial de Colombia, escala 1:100.000 - IGAC",
        formato: "GeoJSON",
        sistema: "WGS 84 - EPSG:4326",
        procesamiento: "Clasificación de la red vial.",
        descripcion: "Representa las categorías de vías identificadas en el área de estudio.",
        limitaciones: "La información depende de la actualización y escala de la fuente original."
    }

    
    
};


// Mostrar información según la capa seleccionada
document.getElementById("seleccionarCapa").addEventListener("change", function() {

    const capa = metadatosCapas[this.value];
    const contenido = document.getElementById("contenidoMetadatos");

    if (!capa) {
        contenido.innerHTML = "<p>Seleccione una capa para consultar su información.</p>";
        return;
    }

    contenido.innerHTML = `
        <h4>${capa.nombre}</h4>
        <p><strong>Fuente:</strong> ${capa.fuente}</p>
        <p><strong>Formato:</strong> ${capa.formato}</p>
        <p><strong>Sistema de referencia:</strong> ${capa.sistema}</p>
        <p><strong>Procesamiento:</strong> ${capa.procesamiento}</p>
        <p><strong>Descripción:</strong> ${capa.descripcion}</p>
        <p><strong>Limitaciones:</strong> ${capa.limitaciones}</p>
    `;
});
    






















    