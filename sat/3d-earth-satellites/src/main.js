
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI5YzA3MjdmNi03ZGFmLTRhMGUtYTExMi1lNDYxYzZhMzdhNmEiLCJpZCI6MjkzMzY5LCJpYXQiOjE3NTc2MDMzNTh9.eE-bszqQ613sPiWkI1AdgDDXj8b83WKH6r0R7g2cJro';

const TLE_URL = "https://celestrak.com/NORAD/elements/gp.php?GROUP=active&FORMAT=tle";
const TLE_REFRESH_MS = 5 * 60 * 1000;  
const POSITION_UPDATE_MS = 1000;       
const MAX_SATS = 500;                  

const viewer = new Cesium.Viewer('cesiumContainer', {
  timeline: false,
  animation: false,
  shouldAnimate: true,
  baseLayerPicker: true,
  infoBox: false,
  selectionIndicator: false,
  // No custom imageryProvider or terrainProvider
});

let satRecords = [];
let satEntities = new Map();

function parseTLEText(tleText) {
  const lines = tleText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const out = [];
  for (let i = 0; i < lines.length;) {
    if (i + 2 < lines.length && lines[i+1].startsWith('1 ') && lines[i+2].startsWith('2 ')) {
      out.push({ name: lines[i], tle1: lines[i+1], tle2: lines[i+2] });
      i += 3;
    } else if (i + 1 < lines.length && lines[i].startsWith('1 ') && lines[i+1].startsWith('2 ')) {
      const tle1 = lines[i];
      const tle2 = lines[i+1];
      const norad = tle1.substring(2,7).trim();
      out.push({ name: 'NORAD-' + norad, tle1, tle2 });
      i += 2;
    } else {
      i++;
    }
  }
  return out;
}

async function fetchAndLoadTLEs() {
  try {
    const res = await fetch(TLE_URL);
    if (!res.ok) throw new Error('TLE fetch failed: ' + res.status);
    const txt = await res.text();
    const parsed = parseTLEText(txt);

    const selected = (MAX_SATS && parsed.length > MAX_SATS) ? parsed.slice(0, MAX_SATS) : parsed;

    satRecords = selected.map(p => {
      const satrec = satellite.twoline2satrec(p.tle1, p.tle2);
      return { name: p.name, tle1: p.tle1, tle2: p.tle2, satrec };
    });

    createOrUpdateEntities();
  } catch (err) {
    console.error(err);
  }
}

function createOrUpdateEntities() {
  const newKeys = new Set(satRecords.map((s, i) => `${i}-${s.satrec.satnum}`));
  for (const key of Array.from(satEntities.keys())) {
    if (!newKeys.has(key)) {
      viewer.entities.remove(satEntities.get(key));
      satEntities.delete(key);
    }
  }

  satRecords.forEach((s, idx) => {
    const key = `${idx}-${s.satrec.satnum}`;
    if (!satEntities.has(key)) {
      const ent = viewer.entities.add({
        id: key,
        name: s.name,
        position: Cesium.Cartesian3.fromDegrees(0,0,0),
        point: { pixelSize: 4, color: Cesium.Color.YELLOW },
        label: {
          text: s.name,
          font: '12px sans-serif',
          pixelOffset: new Cesium.Cartesian2(8, 0),
          scaleByDistance: new Cesium.NearFarScalar(1000000, 1.0, 1.0e9, 0.1)
        },
        description: `TLE:\n${s.tle1}\n${s.tle2}`
      });
      satEntities.set(key, ent);
    }
  });
}

function tleToCartesian(satrec, time) {
  const positionAndVelocity = satellite.propagate(satrec, time);
  const positionEci = positionAndVelocity.position;

  if (!positionEci) return null;

  const gmst = satellite.gstimeFromDate(time);
  const geodetic = satellite.eciToGeodetic(positionEci, gmst);

  const longitude = geodetic.longitude * (180 / Math.PI);
  const latitude = geodetic.latitude * (180 / Math.PI);
  const height = geodetic.height * 1000;

  return Cesium.Cartesian3.fromDegrees(longitude, latitude, height);
}

function startPositionUpdates() {
  setInterval(() => {
    const now = new Date();
    for (let i = 0; i < satRecords.length; i++) {
      const s = satRecords[i];
      const key = `${i}-${s.satrec.satnum}`;
      const ent = satEntities.get(key);
      if (!ent) continue;
      const pos = tleToCartesian(s.satrec, now);
      if (pos) ent.position = pos;
    }
  }, POSITION_UPDATE_MS);
}

fetchAndLoadTLEs().then(() => {
  startPositionUpdates();
  drawOrbitPaths();
});

setInterval(() => {
  fetchAndLoadTLEs().then(() => drawOrbitPaths());
}, TLE_REFRESH_MS);

// fetchAndLoadTLEs().then(() => {
//   startPositionUpdates();
// });

// setInterval(() => fetchAndLoadTLEs(), TLE_REFRESH_MS);


viewer.camera.flyTo({
  destination: Cesium.Cartesian3.fromDegrees(0, 0, 7000000)
});

function drawOrbitPaths(minutesAhead = 90, stepSeconds = 30) {
  // Remove old orbit paths
  viewer.entities.values
    .filter(e => e._isOrbitPath)
    .forEach(e => viewer.entities.remove(e));

  const now = new Date();

  satRecords.forEach((s, idx) => {
    const positions = [];
    for (let t = 0; t <= minutesAhead * 60; t += stepSeconds) {
      const future = new Date(now.getTime() + t * 1000);
      const pos = tleToCartesian(s.satrec, future);
      if (pos) positions.push(pos);
    }
    if (positions.length > 1) {
      const pathEntity = viewer.entities.add({
        polyline: {
          positions,
          width: 1.5,
          material: Cesium.Color.CYAN.withAlpha(0.6),
        },
        show: true,
      });
      pathEntity._isOrbitPath = true; // Mark for easy removal
    }
  });
}

//python -m http.server 8000