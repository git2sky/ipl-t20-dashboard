import React from 'react';
import { Match } from '../types';

export default function ScheduleTable({ matches }: { matches: Match[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="mt-6 min-w-full divide-y divide-gray-200 text-xs md:text-sm">
        <thead>
          <tr>
            <th className="text-left">Date</th>
            <th className="text-left">Time</th>
            <th className="text-left">Teams</th>
            <th className="text-left">Venue</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((match) => (
            <tr key={match.id}>
              <td>{match.date}</td>
              <td>{match.time}</td>
              <td>
                {match.teams[0].shortName} vs {match.teams[1].shortName}
              </td>
              <td>{match.venue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
