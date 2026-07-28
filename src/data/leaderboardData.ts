export interface Runner {
  rank: number;
  name: string;
  username: string;
  areaKm2: number;
  runsThisSeason: number;
  region: string;
  faction: "orange" | "green";
  streakDays: number;
  avatarUrl: string;
  badgeTitle: string;
}

export const LEADERBOARD_DATA: Runner[] = [
  {
    rank: 1,
    name: "Arya 'Warlord' Pratama",
    username: "@aryarunner",
    areaKm2: 42.8,
    runsThisSeason: 58,
    region: "Jakarta Selatan",
    faction: "orange",
    streakDays: 24,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    badgeTitle: "Territory King - S4"
  },
  {
    rank: 2,
    name: "Siti 'Apex Strider' Nurhaliza",
    username: "@siti_strikes",
    areaKm2: 38.5,
    runsThisSeason: 52,
    region: "Bandung Kota",
    faction: "green",
    streakDays: 19,
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
    badgeTitle: "Green Vanguard"
  },
  {
    rank: 3,
    name: "Budi 'Route Conqueror' Santoso",
    username: "@budiruns",
    areaKm2: 35.1,
    runsThisSeason: 49,
    region: "Surabaya Timur",
    faction: "orange",
    streakDays: 15,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    badgeTitle: "Orange Overlord"
  },
  {
    rank: 4,
    name: "Diana 'Ghost Runner' Kusuma",
    username: "@dianakusuma",
    areaKm2: 29.4,
    runsThisSeason: 41,
    region: "Tangerang Selatan",
    faction: "green",
    streakDays: 12,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    badgeTitle: "Zone Specialist"
  },
  {
    rank: 5,
    name: "Reza 'Night Prowler' Wijaya",
    username: "@rezarun",
    areaKm2: 26.8,
    runsThisSeason: 38,
    region: "Yogyakarta",
    faction: "orange",
    streakDays: 10,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    badgeTitle: "Territory Raider"
  },
  {
    rank: 6,
    name: "Fiona 'Pace Master' Tan",
    username: "@fionatran",
    areaKm2: 24.2,
    runsThisSeason: 34,
    region: "Semarang Tengah",
    faction: "green",
    streakDays: 9,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    badgeTitle: "Sector Defender"
  },
  {
    rank: 7,
    name: "Dimas 'Dawn Patrol' Anggara",
    username: "@dimas_prowl",
    areaKm2: 22.0,
    runsThisSeason: 30,
    region: "Malang Kota",
    faction: "orange",
    streakDays: 8,
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    badgeTitle: "Pace Dominator"
  }
];

export const REGIONS_LIST = [
  "Semua Wilayah",
  "Jakarta Selatan",
  "Bandung Kota",
  "Surabaya Timur",
  "Tangerang Selatan",
  "Yogyakarta",
  "Semarang Tengah",
  "Malang Kota"
];
