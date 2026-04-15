const geometryData = mapDiv.dataset.geometry;

if (geometryData) {
    const geojson = JSON.parse(geometryData);

    const map = L.map("map").setView(
        [geojson.coordinates[1], geojson.coordinates[0]],
        13
    );

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    L.geoJSON(geojson, {
        onEachFeature: function (feature, layer) {
            layer.bindPopup("📍 Property Location");
        }
    }).addTo(map);

    setTimeout(() => map.invalidateSize(), 300);
}