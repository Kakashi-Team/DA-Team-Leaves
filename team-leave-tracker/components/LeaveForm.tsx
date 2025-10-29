
import React, { useState } from 'react';
import { LeaveEntry, LeaveType, TeamMember } from '../types';
import { TEAM_MEMBERS } from '../constants';

interface LeaveFormProps {
  addLeave: (entry: Omit<LeaveEntry, 'id'>) => void;
}

const LeaveForm: React.FC<LeaveFormProps> = ({ addLeave }) => {
  const [teamMemberId, setTeamMemberId] = useState<string>(TEAM_MEMBERS[0]?.id || '');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<LeaveType>(LeaveType.FULL_DAY);
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamMemberId || !date || !type) {
      setError('All fields are required.');
      return;
    }
    setError('');
    addLeave({ teamMemberId, date, type });
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">Add New Leave</h2>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="team-member" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Team Member
          </label>
          <select
            id="team-member"
            value={teamMemberId}
            onChange={(e) => setTeamMemberId(e.target.value)}
            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-200"
          >
            {TEAM_MEMBERS.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Date
          </label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-1 block w-full pl-3 pr-4 py-2 text-base border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-200"
          />
        </div>
        <div>
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300">Leave Type</span>
          <div className="mt-2 space-y-2">
            {Object.values(LeaveType).map((leaveType) => (
              <div key={leaveType} className="flex items-center">
                <input
                  id={leaveType}
                  name="leave-type"
                  type="radio"
                  value={leaveType}
                  checked={type === leaveType}
                  onChange={() => setType(leaveType)}
                  className="focus:ring-sky-500 h-4 w-4 text-sky-600 border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-700"
                />
                <label htmlFor={leaveType} className="ml-3 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {leaveType}
                </label>
              </div>
            ))}
          </div>
        </div>
        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
        >
          Add Leave
        </button>
      </form>
    </div>
  );
};

export default LeaveForm;
