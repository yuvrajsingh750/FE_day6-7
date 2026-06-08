'use client';

import { useEffect, useRef } from 'react';
import Feature from 'ol/Feature';
import Point from 'ol/geom/Point';
import TileLayer from 'ol/layer/Tile';
import VectorLayer from 'ol/layer/Vector';
import Map from 'ol/Map';
import { fromLonLat } from 'ol/proj';
import OSM from 'ol/source/OSM';
import VectorSource from 'ol/source/Vector';
import { Circle, Fill, Stroke, Style } from 'ol/style';
import View from 'ol/View';

import { MAP_DEFAULT } from '@/api/countries';
import { useCountryStore } from '@/store/countryStore';
import type { CountryItem } from '@/types/country';

import 'ol/ol.css';

export default function CountryMap({ data }: { data: CountryItem[] }) {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const pointsRef = useRef<VectorSource | null>(null);

  const center = useCountryStore((s) => s.mapCenter);
  const zoom = useCountryStore((s) => s.mapZoom);
  const selected = useCountryStore((s) => s.selected);
  const pickCountry = useCountryStore((s) => s.pickCountry);

  useEffect(() => {
    if (!elRef.current || mapRef.current) return;

    const points = new VectorSource();
    pointsRef.current = points;

    const map = new Map({
      target: elRef.current,
      layers: [
        new TileLayer({ source: new OSM() }),
        new VectorLayer({ source: points }),
      ],
      view: new View({
        center: fromLonLat([MAP_DEFAULT.center[1], MAP_DEFAULT.center[0]]),
        zoom: MAP_DEFAULT.zoom,
      }),
    });

    map.on('click', (e) => {
      map.forEachFeatureAtPixel(e.pixel, (f) => {
        const c = f.get('data') as CountryItem | undefined;
        if (c) pickCountry(c);
      });
    });

    mapRef.current = map;
    return () => {
      map.setTarget(undefined);
      mapRef.current = null;
    };
  }, [pickCountry]);

  useEffect(() => {
    const src = pointsRef.current;
    if (!src) return;

    src.clear();
    for (const c of data) {
      if (!c.latlng) continue;
      const [lat, lng] = c.latlng;
      const f = new Feature({
        geometry: new Point(fromLonLat([lng, lat])),
        data: c,
      });
      const active = selected?.id === c.id;
      f.setStyle(
        new Style({
          image: new Circle({
            radius: active ? 7 : 5,
            fill: new Fill({ color: active ? '#2563eb' : '#444' }),
            stroke: new Stroke({ color: '#fff', width: 2 }),
          }),
        }),
      );
      src.addFeature(f);
    }
  }, [data, selected]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const [lat, lng] = center;
    map
      .getView()
      .animate({ center: fromLonLat([lng, lat]), zoom, duration: 350 });
  }, [center, zoom]);

  return <div ref={elRef} className="h-[500px] w-full border" />;
}
