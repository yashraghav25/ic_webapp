export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  collegeName: string;
  track1: string | null;
  track2: string | null;
  track3: string | null;
  track4: string | null;
  finalScore: number;
}
