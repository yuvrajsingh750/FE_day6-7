'use client';

import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { getCountries } from '@/api/countries';
import { useCountryStore } from '@/store/countryStore';
import type { Country, CountryItem } from '@/types/country';

function mapCountry(raw: Country): CountryItem {
  const [lat, lng] = raw.latlng ?? [];

  return {
    id: raw.name.common,
    name: raw.name.common,
    capital: raw.capital?.[0] ?? '-',
    population: raw.population,
    region: raw.region,
    subregion: raw.subregion ?? '',
    latlng: lat != null && lng != null ? [lat, lng] : null,
    flag: raw.flags.png,
  };
}

export function useCountries() {
  const search = useCountryStore((state) => state.search);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['countries'],
    queryFn: getCountries,
    staleTime: 600_000,
  });

  const all = useMemo(() => {
    if (!data) return [] as CountryItem[];
    return (data as Country[])
      .map(mapCountry)
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [data]);

  const countries = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return all;

    return all.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.capital.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q),
    );
  }, [all, search]);

  const forMap = useMemo(() => all.filter((c) => c.latlng), [all]);

  return { countries, forMap, isLoading, isError, error, refetch };
}
