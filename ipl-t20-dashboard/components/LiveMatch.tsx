import React from 'react';
import { Match } from '../types';
import MatchCard from './MatchCard';

export default function LiveMatch({ match }: { match: Match }) {
  if (!match) return null;
  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Live Match</h2>
      <MatchCard match={match} />
      <div className="flex justify-between mt-2">
        {Object.entries(match.scores ?? {}).map(([team, score]) => (
          <div key={team} className="w-1/2 text-center">
            <div className="font-semibold">{team}</div>
            <div className="text-lg">{score}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
