import { useEffect, useState } from 'react';
import { COUNTRIES, getRegions } from './config/countries';
import { searchPlaces, type Place } from './services/geocoding';
import { getRoute } from './services/routing';
import { useGeolocation } from './hooks/useGeolocation';

export default function App() {
  const [regions, setRegions] = useState<string[]>([]);
  const [from, setFrom] = useState<Place | null>(null);
  const [to, setTo] = useState<Place | null>(null);
  const [qFrom, setQFrom] = useState("");
  const [qTo, setQTo] = useState("");
  const [sFrom, setSFrom] = useState<Place[]>([]);
  const [sTo, setSTo] = useState<Place[]>([]);
  const [dist, setDist] = useState<number | null>(null);
  const { location, getLocation } = useGeolocation();

  useEffect(() => {
    getRegions("DZ").then((r: string[]) => setRegions(r));
  }, []);

  useEffect(() => {
    if (from && to) {
      getRoute(from, to).then((r: any) => setDist(r.distanceKm));
    }
  }, [from, to]);

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui' }}>
      <h1>IMR - Algeria</h1>
      <p>Regions from database: {regions.length} regions</p>
      <button onClick={getLocation}>Get current location</button>
      {location && <p>Lat: {location.lat} Lon: {location.lon}</p>}

      <div style={{ marginTop: 20 }}>
        <input placeholder="From" value={qFrom} onChange={async (e: any) => {
          setQFrom(e.target.value);
          const res = await searchPlaces(e.target.value, null, COUNTRIES.DZ.bbox);
          setSFrom(res);
        }} />
        {sFrom.map((p: Place) => <div key={p.displayName} onClick={() => {setFrom(p); setQFrom(p.name); setSFrom([]);}} style={{cursor:'pointer', background:'#eee', margin:2}}>{p.displayName}</div>)}
      </div>

      <div style={{ marginTop: 10 }}>
        <input placeholder="To" value={qTo} onChange={async (e: any) => {
          setQTo(e.target.value);
          const res = await searchPlaces(e.target.value, from, COUNTRIES.DZ.bbox);
          setSTo(res);
        }} />
        {sTo.map((p: Place) => <div key={p.displayName} onClick={() => {setTo(p); setQTo(p.name); setSTo([]);}} style={{cursor:'pointer', background:'#eee', margin:2}}>{p.displayName}</div>)}
      </div>

      {dist && <h2>Distance: {dist.toFixed(1)} km</h2>}
    </div>
  );
}