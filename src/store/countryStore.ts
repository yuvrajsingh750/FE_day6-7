import { create } from 'zustand';

import { MAP_DEFAULT, MAP_FOCUS_ZOOM } from '@/api/countries';
import type { CountryItem } from '@/types/country';

export const useCountryStore = create<{
  selected: CountryItem | null;
  search: string;
  mapCenter: [number, number];
  mapZoom: number;
  panelOpen: boolean;
  setSelected: (c: CountryItem | null) => void;
  setSearch: (v: string) => void;
  setMapCenter: (c: [number, number]) => void;
  setMapZoom: (z: number) => void;
  setPanelOpen: (v: boolean) => void;
  pickCountry: (c: CountryItem) => void;
  resetMap: () => void;
  clearAll: () => void;
}>((set) => ({
  selected: null,
  search: '',
  mapCenter: MAP_DEFAULT.center,
  mapZoom: MAP_DEFAULT.zoom,
  panelOpen: true,

  setSelected: (selected) => set({ selected }),
  setSearch: (search) => set({ search }),
  setMapCenter: (mapCenter) => set({ mapCenter }),
  setMapZoom: (mapZoom) => set({ mapZoom }),
  setPanelOpen: (panelOpen) => set({ panelOpen }),

  pickCountry: (country) =>
    set({
      selected: country,
      mapCenter: country.latlng ?? MAP_DEFAULT.center,
      mapZoom: country.latlng ? MAP_FOCUS_ZOOM : MAP_DEFAULT.zoom,
    }),

  resetMap: () =>
    set({ mapCenter: MAP_DEFAULT.center, mapZoom: MAP_DEFAULT.zoom }),

  clearAll: () =>
    set({
      search: '',
      selected: null,
      mapCenter: MAP_DEFAULT.center,
      mapZoom: MAP_DEFAULT.zoom,
    }),
}));
