import { useEffect, useState } from 'react';
import { IplData } from '../types';
import LiveMatch from '../components/LiveMatch';
import UpcomingMatches from '../components/UpcomingMatches';
import PointsTable from '../components/PointsTable';
import ScheduleTable from '../components/ScheduleTable';

export default function Home() {
  const [iplData, setIplData] = useState<IplData | null>(null);

  useEffect(() => {
    fetch('/api/scrape')
      .then((res) => res.json())
      .then((data) => setIplData(data));
  }, []);

  if (!iplData) return <p>Loading...</p>;

  return (
    <main className="p-2 max-w-3xl mx-auto">
      {iplData.liveMatch ? (
        <LiveMatch match={iplData.liveMatch} />
      ) : (
        <UpcomingMatches matches={iplData.upcomingMatches} />
      )}

      <PointsTable entries={iplData.pointsTable} />
      <ScheduleTable matches={iplData.schedule} />
    </main>
  );
}
