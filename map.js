
const map = L.map('map' || document.body).setView([-9.6,119.6],10);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap contributors'}).addTo(map);

fetch('/data/species.json').then(r=>r.json()).then(list=>{
  const colorMap = { 'CR':'#d32f2f', 'EN':'#d84315', 'VU':'#ff9800', 'NT':'#ffc107', 'LC':'#4caf50' };
  list.forEach(spec=>{
    const color = colorMap[spec.status_iucn] || '#6fa3a3';
    const imgSrc = spec.photo || '/assets/images/placeholder-species.jpg';
    if(spec.geo && spec.geo.type === 'Point'){
      const [lon,lat] = spec.geo.coordinates;
      const icon = L.divIcon({html:`<div style="background:${color};width:18px;height:18px;border-radius:50%;"></div>`});
      const marker = L.marker([lat,lon],{icon}).addTo(map);
      const popupHtml = `<div style="width:260px"><img src="${imgSrc}" style="width:100%;height:120px;object-fit:cover;border-radius:6px"/><h3>${spec.nama_ind}</h3><em>${spec.nama_ilmiah}</em><p><strong>Status:</strong> ${spec.status_iucn}</p><p><strong>Habitat:</strong> ${spec.habitat}</p></div>`;
      marker.bindPopup(popupHtml);
    } else if(spec.geo && spec.geo.type === 'Polygon'){
      L.geoJSON(spec.geo,{style:{color,weight:2,fillOpacity:0.12}}).addTo(map).bindPopup(`<strong>${spec.nama_ind}</strong>`);
    }
  });
});
