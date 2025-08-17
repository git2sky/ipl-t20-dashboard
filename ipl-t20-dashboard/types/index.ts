export interface Team {
  name: string;
  shortName: string;
  logoUrl: string;
}

export interface Match {
  id: string;
  date: string;
  time: string;
  teams: Team[];
  venue: string;
  status: 'upcoming' | 'live' | 'completed';
  scores?: { [teamShort: string]: string };
}


export interface PointsTableEntry {
  team: Team;
  played: number;
  won: number;
  lost: number;
  points: number;
  nrr: number;
}

export interface IplData {
  liveMatch?: Match;
  upcomingMatches: Match[];
  pointsTable: PointsTableEntry[];
  schedule: Match[];
}
