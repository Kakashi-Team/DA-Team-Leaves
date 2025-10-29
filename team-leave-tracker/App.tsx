
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import LeaveForm from './components/LeaveForm';
import LeaveCalendar from './components/LeaveCalendar';
import LeaveList from './components/LeaveList';
import { LeaveEntry } from './types';
import { TEAM_MEMBERS } from './constants';

const App: React.FC = () => {
  const [leaveEntries, setLeaveEntries] = useState<LeaveEntry[]>(() => {
    try {
      const savedEntries = localStorage.getItem('leaveEntries');
      return savedEntries ? JSON.parse(savedEntries) : [];
    } catch (error) {
      console.error('Error reading from localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('leaveEntries', JSON.stringify(leaveEntries));
    } catch (error) {
      console.error('Error writing to localStorage', error);
    }
  }, [leaveEntries]);

  const addLeave = (entry: Omit<LeaveEntry, 'id'>) => {
    // Prevent duplicate entries for the same person on the same day
    const isDuplicate = leaveEntries.some(
      e => e.teamMemberId === entry.teamMemberId && e.date === entry.date
    );

    if (isDuplicate) {
      alert('This team member already has a leave entry for this date.');
      return;
    }

    const newEntry: LeaveEntry = {
      ...entry,
      id: `${new Date().getTime()}-${Math.random()}`,
    };
    setLeaveEntries([...leaveEntries, newEntry]);
  };

  const deleteLeave = (id: string) => {
    setLeaveEntries(leaveEntries.filter((entry) => entry.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <Header />
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1 space-y-8">
              <LeaveForm addLeave={addLeave} />
              <LeaveList entries={leaveEntries} deleteLeave={deleteLeave} />
            </div>
            <div className="md:col-span-2">
              <LeaveCalendar entries={leaveEntries} teamMembers={TEAM_MEMBERS} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
