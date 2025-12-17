
import React, { useState, useEffect, useMemo } from 'react';
import { ScoreEntry, TeamStats, PlayerStats, Team, Player } from './types';
import { INITIAL_TEAMS, INITIAL_PLAYERS } from './constants';
import Dashboard from './components/Dashboard';
import Scoring from './components/Scoring';
import Setup from './components/Setup';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'scoring' | 'setup'>('dashboard');
  const [scores, setScores] = useState<ScoreEntry[]>([]);
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);

  // Persistence
  useEffect(() => {
    const savedScores = localStorage.getItem('holiday_scores_2025');
    const savedTeams = localStorage.getItem('holiday_teams_2025');
    const savedPlayers = localStorage.getItem('holiday_players_2025');

    if (savedScores) setScores(JSON.parse(savedScores));
    if (savedTeams) setTeams(JSON.parse(savedTeams));
    if (savedPlayers) setPlayers(JSON.parse(savedPlayers));
  }, []);

  useEffect(() => {
    localStorage.setItem('holiday_scores_2025', JSON.stringify(scores));
    localStorage.setItem('holiday_teams_2025', JSON.stringify(teams));
    localStorage.setItem('holiday_players_2025', JSON.stringify(players));
  }, [scores, teams, players]);

  const addScore = (playerId: string, gameId: string, points: number) => {
    const newEntry: ScoreEntry = {
      id: Math.random().toString(36).substr(2, 9),
      playerId,
      gameId,
      points,
      timestamp: Date.now()
    };
    setScores(prev => [...prev, newEntry]);
  };

  const updateTeam = (id: string, name: string) => {
    setTeams(prev => prev.map(t => t.id === id ? { ...t, name } : t));
  };

  const updatePlayer = (id: string, name: string) => {
    setPlayers(prev => prev.map(p => p.id === id ? { ...p, name } : p));
  };

  const clearData = () => {
    if (window.confirm("This will clear all scores, team names, and player names. Reset to defaults?")) {
      setScores([]);
      setTeams(INITIAL_TEAMS);
      setPlayers(INITIAL_PLAYERS);
      localStorage.removeItem('holiday_scores_2025');
      localStorage.removeItem('holiday_teams_2025');
      localStorage.removeItem('holiday_players_2025');
    }
  };

  const stats = useMemo(() => {
    const playerStatsMap: Record<string, PlayerStats> = {};
    const teamStatsMap: Record<string, TeamStats> = {};

    players.forEach(p => {
      playerStatsMap[p.id] = {
        playerId: p.id,
        playerName: p.name,
        teamId: p.teamId,
        totalPoints: 0,
        gameScores: {}
      };
    });

    teams.forEach(t => {
      teamStatsMap[t.id] = {
        teamId: t.id,
        totalPoints: 0,
        gameBreakdown: {}
      };
    });

    scores.forEach(s => {
      if (playerStatsMap[s.playerId]) {
        playerStatsMap[s.playerId].totalPoints += s.points;
        playerStatsMap[s.playerId].gameScores[s.gameId] = (playerStatsMap[s.playerId].gameScores[s.gameId] || 0) + s.points;
      }
      
      const pObj = players.find(p => p.id === s.playerId);
      const teamId = pObj?.teamId;
      if (teamId && teamStatsMap[teamId]) {
        teamStatsMap[teamId].totalPoints += s.points;
        teamStatsMap[teamId].gameBreakdown[s.gameId] = (teamStatsMap[teamId].gameBreakdown[s.gameId] || 0) + s.points;
      }
    });

    return {
      teams: Object.values(teamStatsMap).sort((a, b) => b.totalPoints - a.totalPoints),
      players: Object.values(playerStatsMap).sort((a, b) => b.totalPoints - a.totalPoints)
    };
  }, [scores, teams, players]);

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-white/50">
      {/* White Header */}
      <header className="h-20 flex-shrink-0 bg-white border-b border-slate-200 flex items-center px-8 justify-between relative z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <i className="fa-solid fa-sleigh text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-holiday leading-none text-red-600">Staples Supply Chain Holiday Games 2025</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-black">Competition Dashboard</p>
          </div>
        </div>

        <nav className="flex items-center gap-2 bg-slate-50 p-1 rounded-2xl border border-slate-200">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`px-8 py-2 rounded-xl font-bold transition-all text-sm ${activeTab === 'dashboard' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-500 hover:text-red-500'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('scoring')}
            className={`px-8 py-2 rounded-xl font-bold transition-all text-sm ${activeTab === 'scoring' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-500 hover:text-red-500'}`}
          >
            Scoring
          </button>
          <button 
            onClick={() => setActiveTab('setup')}
            className={`px-8 py-2 rounded-xl font-bold transition-all text-sm ${activeTab === 'setup' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-500 hover:text-red-500'}`}
          >
            Setup
          </button>
        </nav>

        <button 
          onClick={clearData}
          className="text-[9px] font-black uppercase text-slate-300 hover:text-red-400 transition-colors tracking-widest"
        >
          Reset Data
        </button>
      </header>

      {/* Main Content Area - No scroll on Dashboard */}
      <main className={`flex-1 overflow-hidden p-6 ${activeTab !== 'dashboard' ? 'overflow-y-auto' : ''}`}>
        <div className="max-w-[1600px] mx-auto h-full">
          {activeTab === 'dashboard' && <Dashboard teamStats={stats.teams} mvpStats={stats.players} teams={teams} />}
          {activeTab === 'scoring' && <Scoring teams={teams} players={players} onAddScore={addScore} />}
          {activeTab === 'setup' && <Setup teams={teams} players={players} onUpdateTeam={updateTeam} onUpdatePlayer={updatePlayer} />}
        </div>
      </main>
    </div>
  );
};

export default App;
