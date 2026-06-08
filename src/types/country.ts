export type Country = {
  name: { common: string };
  capital?: string[];
  population: number;
  region: string;
  subregion?: string;
  latlng?: [number, number];
  flags: { png: string; alt?: string };
};

export type CountryItem = {
  id: string;
  name: string;
  capital: string;
  population: number;
  region: string;
  subregion: string;
  latlng: [number, number] | null;
  flag: string;
};
