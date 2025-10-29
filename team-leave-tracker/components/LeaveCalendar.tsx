
import React, { useState } from 'react';
import { LeaveEntry, TeamMember } from '../types';
import { LEAVE_TYPE_DETAILS } from '../constants';
import { ChevronLeftIcon, ChevronRightIcon } from '../constants';

interface LeaveCalendarProps {
  entries: LeaveEntry[];
  teamMembers: TeamMember[];
}

const LeaveCalendar: React.FC<LeaveCalendarProps> = ({ entries, teamMembers }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const renderHeader = () => {
    const dateFormat = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long' });
    return (
      <div className="flex justify-between items-center py-2 px-1">
        <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300">
          <ChevronLeftIcon className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
          {dateFormat.format(currentDate)}
        </h2>
        <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300">
          <ChevronRightIcon className="w-6 h-6" />
        </button>
      </div>
    );
  };

  const renderDays = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (
      <div className="grid grid-cols-7 text-center font-medium text-slate-600 dark:text-slate-400 text-xs py-2">
        {days.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const monthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(monthStart);
    startDate.setDate(startDate.getDate() - monthStart.getDay());
    const endDate = new Date(monthEnd);
    endDate.setDate(endDate.getDate() + (6 - monthEnd.getDay()));

    const cells = [];
    let day = startDate;
    
    while (day <= endDate) {
      const formattedDate = day.toISOString().split('T')[0];
      const isCurrentMonth = day.getMonth() === currentDate.getMonth();
      const isToday = new Date().toISOString().split('T')[0] === formattedDate;

      const dayEntries = entries.filter((entry) => entry.date === formattedDate);

      cells.push(
        <div
          key={formattedDate}
          className={`relative border border-slate-200 dark:border-slate-700 min-h-[120px] p-1 ${isCurrentMonth ? 'bg-white dark:bg-slate-800' : 'bg-slate-100 dark:bg-slate-900/50'}`}
        >
          <span className={`text-sm ${isToday ? 'bg-sky-500 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold' : (isCurrentMonth ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400 dark:text-slate-500')}`}>
            {day.getDate()}
          </span>
          <div className="mt-1 space-y-1 overflow-y-auto max-h-24">
            {dayEntries.map(entry => {
              const member = teamMembers.find(m => m.id === entry.teamMemberId);
              return (
                <div key={entry.id} className="flex items-center text-xs p-1 rounded-md bg-opacity-20 bg-slate-200 dark:bg-slate-700">
                  <span className={`w-2 h-2 rounded-full mr-2 ${LEAVE_TYPE_DETAILS[entry.type].color}`}></span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{member?.name.split(' ')[0]} - {LEAVE_TYPE_DETAILS[entry.type].short}</span>
                </div>
              );
            })}
          </div>
        </div>
      );
      day.setDate(day.getDate() + 1);
    }
    return <div className="grid grid-cols-7">{cells}</div>;
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
    </div>
  );
};

export default LeaveCalendar;
