import React from 'react';
import { PointsTableEntry } from '../types';

export default function PointsTable({ entries }: { entries: PointsTableEntry[] }) {
  return (
    <table className="w-full table-fixed mt-4 text-xs md:text-sm">
      <thead>
        <tr className="bg-gray-100">
            <th className="px-2 text-left">Team</th>
            <th className="text-left">P</th>
            <th className="text-left">W</th>
            <th className="text-left">L</th>
            <th className="text-left">Pts</th>
            <th className="text-left">NRR</th>
          </tr>
      </thead>
      <tbody>
        {entries.map((entry, i) => (
          <tr key={entry.team.shortName} className={i < 4 ? 'bg-green-100' : ''}>
            <td className="px-2 py-1 flex items-center">
              <img
                src={entry.team.logoUrl}
                alt={entry.team.shortName}
                className="h-4 w-4 mr-1"
              />
              {entry.team.shortName}
            </td>
            <td>{entry.played}</td>
            <td>{entry.won}</td>
            <td>{entry.lost}</td>
            <td>{entry.points}</td>
            <td>{entry.nrr}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
