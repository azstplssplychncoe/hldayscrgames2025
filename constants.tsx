
import { Team, Player, Game } from './types';

export const INITIAL_TEAMS: Team[] = [
  { id: 't1', name: 'Snowy Snipers', color: 'bg-blue-500', icon: 'fa-snowflake' },
  { id: 't2', name: 'Mistletoe Maulers', color: 'bg-red-500', icon: 'fa-gift' },
  { id: 't3', name: 'Gingerbread Gladiators', color: 'bg-amber-600', icon: 'fa-candy-cane' },
  { id: 't4', name: 'Reindeer Raiders', color: 'bg-emerald-600', icon: 'fa-tree' },
  { id: 't5', name: 'Polar Power', color: 'bg-indigo-400', icon: 'fa-bell' },
];

export const GAMES: Game[] = [
  { id: 'g1', name: 'Mini Putt', icon: 'fa-golf-ball-tee', description: 'Miniature golf challenge.' },
  { id: 'g2', name: 'Darts', icon: 'fa-bullseye', description: 'Precision dart throwing.' },
  { id: 'g3', name: 'Bowling', icon: 'fa-bowling-ball', description: 'Strike and spare competition.' },
  { id: 'g4', name: 'Snowball Toss', icon: 'fa-snowflake', description: 'Target practice with snowballs.' },
  { id: 'g5', name: 'Reindeer Toss', icon: 'fa-ring', description: 'Hoop tossing on antlers.' },
];

export const INITIAL_PLAYERS: Player[] = [
  // Team 1
  { id: 'p1', name: 'Frosty Frank', teamId: 't1' },
  { id: 'p2', name: 'Snowball Sam', teamId: 't1' },
  { id: 'p3', name: 'Icy Isabella', teamId: 't1' },
  { id: 'p4', name: 'Chilly Charlie', teamId: 't1' },
  { id: 'p5', name: 'Blizzard Ben', teamId: 't1' },
  // Team 2
  { id: 'p6', name: 'Holly Helen', teamId: 't2' },
  { id: 'p7', name: 'Berry Barry', teamId: 't2' },
  { id: 'p8', name: 'Merry Mike', teamId: 't2' },
  { id: 'p9', name: 'Jolly Julia', teamId: 't2' },
  { id: 'p10', name: 'Festive Fred', teamId: 't2' },
  // Team 3
  { id: 'p11', name: 'Ginger Gary', teamId: 't3' },
  { id: 'p12', name: 'Snap Sarah', teamId: 't3' },
  { id: 'p13', name: 'Crumble Chris', teamId: 't3' },
  { id: 'p14', name: 'Spice Sophie', teamId: 't3' },
  { id: 'p15', name: 'Bake Bill', teamId: 't3' },
  // Team 4
  { id: 'p16', name: 'Dasher Dan', teamId: 't4' },
  { id: 'p17', name: 'Prancer Pam', teamId: 't4' },
  { id: 'p18', name: 'Vixen Victor', teamId: 't4' },
  { id: 'p19', name: 'Comet Chloe', teamId: 't4' },
  { id: 'p20', name: 'Rudolph Ryan', teamId: 't4' },
  // Team 5
  { id: 'p21', name: 'Bear Bob', teamId: 't5' },
  { id: 'p22', name: 'Arctic Alice', teamId: 't5' },
  { id: 'p23', name: 'Glacier Gus', teamId: 't5' },
  { id: 'p24', name: 'Seal Stan', teamId: 't5' },
  { id: 'p25', name: 'Tundra Tina', teamId: 't5' },
];
