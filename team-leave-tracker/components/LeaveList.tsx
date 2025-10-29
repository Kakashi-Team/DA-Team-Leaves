
import React from 'react';
import { LeaveEntry, TeamMember } from '../types';
import { LEAVE_TYPE_DETAILS, TEAM_MEMBERS } from '../constants';
import { TrashIcon } from '../constants';

interface LeaveListProps {
  entries: LeaveEntry[];
  deleteLeave: (id: string) => void;
}

const LeaveList: React.FC<LeaveListProps> = ({ entries, deleteLeave }) => {
  const sortedEntries = [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const today = new Date().toISOString().split('T')[0];
  const upcomingEntries = sortedEntries.filter(entry => entry.date >= today);

  if (upcomingEntries.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg text-center">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Upcoming Absences</h2>
        <p className="text-slate-500 dark:text-slate-400">No upcoming leave scheduled.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">Upcoming Absences</h2>
      <ul className="space-y-3">
        {upcomingEntries.map((entry) => {
          const member = TEAM_MEMBERS.find((m) => m.id === entry.teamMemberId);
          if (!member) return null;

          return (
            <li key={entry.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
              <div className="flex items-center">
                <img className="w-10 h-10 rounded-full mr-3" src={member.avatar} alt={member.name} />
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">{member.name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {new Date(entry.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 text-xs font-semibold text-white rounded-full ${LEAVE_TYPE_DETAILS[entry.type].color}`}>
                  {entry.type}
                </span>
                <button
                  onClick={() => deleteLeave(entry.id)}
                  className="text-slate-400 hover:text-red-500 dark:text-slate-500 dark:hover:text-red-400"
                  aria-label={`Delete leave for ${member.name}`}
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default LeaveList;
