import React from 'react';
import { Match } from '../types';
import MatchCard from './MatchCard';

export default function UpcomingMatches({ matches }: { matches: Match[] }) {
  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Upcoming Matches</h2>
      {matches.map((match) => (
        <MatchCard key={match.id} match={match} />
      ))}
    </div>
  );
}
