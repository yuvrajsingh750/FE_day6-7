const API =
  'https://restcountries.com/v3.1/all?fields=name,capital,population,flags,latlng,region,subregion';

export const MAP_DEFAULT = { center: [20, 0] as [number, number], zoom: 2 };
export const MAP_FOCUS_ZOOM = 5;

export async function getCountries() {
  const res = await fetch(API);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}
