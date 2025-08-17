import { IplData } from '../types';

export async function fetchIplData(): Promise<IplData> {
  return {
    liveMatch: {
      id: '1',
      date: '2025-08-17',
      time: '19:30',
      teams: [
        { name: 'Chennai Super Kings', shortName: 'CSK', logoUrl: '/csk.png' },
        { name: 'Mumbai Indians', shortName: 'MI', logoUrl: '/mi.png' }
      ],
      venue: 'Wankhede Stadium',
      status: 'live',
      scores: { CSK: '142/3 (16.2)', MI: '188/6 (20.0)' }
    },
    upcomingMatches: [
      {
        id: '2',
        date: '2025-08-18',
        time: '19:30',
        teams: [
          { name: 'Delhi Capitals', shortName: 'DC', logoUrl: '/dc.png' },
          { name: 'Kolkata Knight Riders', shortName: 'KKR', logoUrl: '/kkr.png' }
        ],
        venue: 'Arun Jaitley Stadium',
        status: 'upcoming'
      },
      {
        id: '3',
        date: '2025-08-19',
        time: '19:30',
        teams: [
          { name: 'Royal Challengers Bangalore', shortName: 'RCB', logoUrl: '/rcb.png' },
          { name: 'Sunrisers Hyderabad', shortName: 'SRH', logoUrl: '/srh.png' }
        ],
        venue: 'Chinnaswamy Stadium',
        status: 'upcoming'
      },
      {
        id: '4',
        date: '2025-08-20',
        time: '19:30',
        teams: [
          { name: 'Rajasthan Royals', shortName: 'RR', logoUrl: '/rr.png' },
          { name: 'Gujarat Titans', shortName: 'GT', logoUrl: '/gt.png' }
        ],
        venue: 'Sawai Mansingh Stadium',
        status: 'upcoming'
      },
      {
        id: '5',
        date: '2025-08-21',
        time: '19:30',
        teams: [
          { name: 'Punjab Kings', shortName: 'PBKS', logoUrl: '/pbks.png' },
          { name: 'Lucknow Super Giants', shortName: 'LSG', logoUrl: '/lsg.png' }
        ],
        venue: 'Punjab Cricket Association IS Bindra Stadium',
        status: 'upcoming'
      }
    ],
    pointsTable: [
      { team: { name: 'Chennai Super Kings', shortName: 'CSK', logoUrl: '/csk.png'}, played: 9, won: 7, lost: 2, points: 14, nrr: 1.119 },
      { team: { name: 'Mumbai Indians', shortName: 'MI', logoUrl: '/mi.png'}, played: 9, won: 6, lost: 3, points: 12, nrr: 0.789 },
      { team: { name: 'Delhi Capitals', shortName: 'DC', logoUrl: '/dc.png'}, played: 9, won: 6, lost: 3, points: 12, nrr: 0.654 },
      { team: { name: 'Kolkata Knight Riders', shortName: 'KKR', logoUrl: '/kkr.png'}, played: 9, won: 5, lost: 4, points: 10, nrr: 0.501 },
      { team: { name: 'Royal Challengers Bangalore', shortName: 'RCB', logoUrl: '/rcb.png'}, played: 9, won: 5, lost: 4, points: 10, nrr: 0.350 },
      { team: { name: 'Sunrisers Hyderabad', shortName: 'SRH', logoUrl: '/srh.png'}, played: 9, won: 4, lost: 5, points: 8, nrr: -0.210 },
      { team: { name: 'Rajasthan Royals', shortName: 'RR', logoUrl: '/rr.png'}, played: 9, won: 4, lost: 5, points: 8, nrr: -0.385 },
      { team: { name: 'Gujarat Titans', shortName: 'GT', logoUrl: '/gt.png'}, played: 9, won: 3, lost: 6, points: 6, nrr: -0.420 },
      { team: { name: 'Punjab Kings', shortName: 'PBKS', logoUrl: '/pbks.png'}, played: 9, won: 3, lost: 6, points: 6, nrr: -0.599 },
      { team: { name: 'Lucknow Super Giants', shortName: 'LSG', logoUrl: '/lsg.png'}, played: 9, won: 2, lost: 7, points: 4, nrr: -1.013 }
    ],
    schedule: [
      {
        id: '2',
        date: '2025-08-18',
        time: '19:30',
        teams: [
          { name: 'Delhi Capitals', shortName: 'DC', logoUrl: '/dc.png' },
          { name: 'Kolkata Knight Riders', shortName: 'KKR', logoUrl: '/kkr.png' }
        ],
        venue: 'Arun Jaitley Stadium',
        status: 'upcoming'
      },
      {
        id: '3',
        date: '2025-08-19',
        time: '19:30',
        teams: [
          { name: 'Royal Challengers Bangalore', shortName: 'RCB', logoUrl: '/rcb.png' },
          { name: 'Sunrisers Hyderabad', shortName: 'SRH', logoUrl: '/srh.png' }
        ],
        venue: 'Chinnaswamy Stadium',
        status: 'upcoming'
      },
      {
        id: '4',
        date: '2025-08-20',
        time: '19:30',
        teams: [
          { name: 'Rajasthan Royals', shortName: 'RR', logoUrl: '/rr.png' },
          { name: 'Gujarat Titans', shortName: 'GT', logoUrl: '/gt.png' }
        ],
        venue: 'Sawai Mansingh Stadium',
        status: 'upcoming'
      },
      {
        id: '5',
        date: '2025-08-21',
        time: '19:30',
        teams: [
          { name: 'Punjab Kings', shortName: 'PBKS', logoUrl: '/pbks.png' },
          { name: 'Lucknow Super Giants', shortName: 'LSG', logoUrl: '/lsg.png' }
        ],
        venue: 'Punjab Cricket Association IS Bindra Stadium',
        status: 'upcoming'
      }
    ]
  };
}
