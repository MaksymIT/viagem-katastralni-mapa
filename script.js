// Inicializace mapy
const map = L.map('map', {
    preferCanvas: true
}).setView([50.437, 15.352], 13);

// Mapový podklad
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

map.attributionControl.addAttribution(
    '<a href="https://cuzk.gov.cz/">ČÚZK – RÚIAN</a>'
);

// Katastrální území
const areas = {
    659541: 'Jičín',
    641243: 'Holín',
    740225: 'Robousy',
    776530: 'Valdice'
};

// Druhy pozemků
const landTypes = {
    2: 'Orná půda',
    3: 'Chmelnice',
    4: 'Vinice',
    5: 'Zahrada',
    6: 'Ovocný sad',
    7: 'Trvalý travní porost',
    8: 'Trvalý travní porost',
    10: 'Lesní pozemek',
    11: 'Vodní plocha',
    13: 'Zastavěná plocha a nádvoří',
    14: 'Ostatní plocha'
};

// Načtení parcel
async function loadParcels() {
    try {
        const response = await fetch('api.php');
        const data = await response.json();

        if (!response.ok || data.type !== 'FeatureCollection') {
            throw new Error('Neplatná odpověď API');
        }

        if (data.exceededTransferLimit) {
            throw new Error('Překročen limit API');
        }

     const areaColors = {
    659541: '#2563eb', // Jičín
    641243: '#16a34a', // Holín
    740225: '#f59e0b', // Robousy
    776530: '#dc2626'  // Valdice
};

const parcels = L.geoJSON(data, {
    style: function (feature) {
        const areaCode = feature.properties.katastralniuzemi;
        const fill = areaColors[areaCode] || '#6b7280';

        return {
    color: '#374151',
    weight: 0.8,
    opacity: 0.85,
    fillColor: fill,
    fillOpacity: 0.35
};
        
    },

    onEachFeature: function (feature, layer) {
        const p = feature.properties;

        layer.bindPopup(() => {
            const content = document.createElement('div');

            const number = p.druhcislovanikod === 1
                ? 'st. ' + p.cisloparcely
                : p.cisloparcely;

            const lines = [
                'Parcelní číslo: ' + number,
                'Katastrální území: ' + (areas[p.katastralniuzemi] || 'Neznámé'),
                'Výměra: ' + (p.vymeraparcely ?? 'Neuvedena') + ' m²',
                'Druh pozemku: ' + (landTypes[p.druhpozemkukod] || 'Neuveden')
            ];

            const title = document.createElement('strong');
            title.textContent = 'Informace o parcele';
            content.appendChild(title);

            lines.forEach(line => {
                const row = document.createElement('div');
                row.textContent = line;
                content.appendChild(row);
            });

            return content;
        });
    }
}).addTo(map);

        if (parcels.getBounds().isValid()) {
            map.fitBounds(parcels.getBounds());
        }

        console.log('Počet parcel:', data.features.length);

        console.table(
    Object.entries(areas).map(([code, name]) => ({
        'Katastrální území': name,
        'Počet parcel': data.features.filter(
            f => f.properties.katastralniuzemi === Number(code)
        ).length
    }))
);

    } catch (error) {
        console.error(error);
        alert('Nepodařilo se načíst parcely.');
    }
}

loadParcels();
