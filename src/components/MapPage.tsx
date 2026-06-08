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
      <div className="page-toolbar">
        <h1 className="page-title">Map</h1>
        <div className="toolbar-actions">
          <button
            type="button"
            className="btn"
            onClick={() => setPanelOpen(!panelOpen)}
          >
            toggle info
          </button>
          <button type="button" className="btn" onClick={resetMap}>
            reset view
          </button>
          <button
            type="button"
            className="btn"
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
        <button type="button" className="btn-link" onClick={() => refetch()}>
          couldnt load countries, click to retry
        </button>
      )}

      {!isLoading && !isError && (
        <div className="map-layout">
          <CountryMap data={forMap} />
          {panelOpen && (
            <div className="info-panel">
              {!selected ? (
                <p className="muted">
                  click a marker or pick one from the list
                </p>
              ) : (
                <>
                  <h2>{selected.name}</h2>
                  <p>Capital: {selected.capital}</p>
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
