import React from 'react';
import { Match } from '../types';

export default function MatchCard({ match }: { match: Match }) {
  return (
    <div className="p-4 rounded shadow bg-white flex flex-col md:flex-row items-center mb-4">
      <div className="flex items-center flex-1">
        <img src={match.teams[0].logoUrl} alt={match.teams[0].name} className="h-8 w-8" />
        <span className="mx-2">{match.teams[0].shortName}</span>
        <span className="mx-1 font-bold">vs</span>
        <span className="mx-2">{match.teams[1].shortName}</span>
        <img src={match.teams[1].logoUrl} alt={match.teams[1].name} className="h-8 w-8" />
      </div>
      <div className="text-sm">{match.date} {match.time} | {match.venue}</div>
      <div className="ml-2">
        {match.status === 'live' && (
          <span className="bg-red-500 text-white px-2 py-1 rounded text-xs">LIVE</span>
        )}
      </div>
    </div>
  );
}
