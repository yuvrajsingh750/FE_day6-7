'use client';

import CountryMap from '@/components/CountryMap';
import { useCountries } from '@/hooks/useCountries';
import { useCountryStore } from '@/store/countryStore';

function pop(n: number) {
  return n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : n.toLocaleString();
}

export default function MapPage() {
  const selected = useCountryStore((s) => s.selected);
  const panelOpen = useCountryStore((s) => s.panelOpen);
  const setPanelOpen = useCountryStore((s) => s.setPanelOpen);
  const resetMap = useCountryStore((s) => s.resetMap);
  const clearAll = useCountryStore((s) => s.clearAll);
  const setSelected = useCountryStore((s) => s.setSelected);
  const { forMap, isLoading, isError, refetch } = useCountries();

  return (
    <>
      <div className="mb-3 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Map</h1>
        <div className="space-x-2 text-sm">
          <button
            type="button"
            className="border px-2 py-1"
            onClick={() => setPanelOpen(!panelOpen)}
          >
            toggle info
          </button>
          <button type="button" className="border px-2 py-1" onClick={resetMap}>
            reset view
          </button>
          <button
            type="button"
            className="border px-2 py-1"
            onClick={() => {
              clearAll();
              setSelected(null);
            }}
          >
            clear
          </button>
        </div>
      </div>

      {isLoading && <p>loading map data...</p>}
      {isError && (
        <button
          type="button"
          className="text-red-600 underline"
          onClick={() => refetch()}
        >
          couldnt load countries, click to retry
        </button>
      )}

      {!isLoading && !isError && (
        <div className="grid gap-4 md:grid-cols-[1fr_260px]">
          <CountryMap data={forMap} />
          {panelOpen && (
            <div className="border p-3 text-sm">
              {!selected ? (
                <p className="text-gray-500">
                  click a marker or pick one from the list
                </p>
              ) : (
                <>
                  <h2 className="text-base font-semibold">{selected.name}</h2>
                  <p className="mt-2">Capital: {selected.capital}</p>
                  <p>Region: {selected.region}</p>
                  <p>Pop: {pop(selected.population)}</p>
                  {selected.latlng && (
                    <p>
                      Coords: {selected.latlng[0]}, {selected.latlng[1]}
                    </p>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}
