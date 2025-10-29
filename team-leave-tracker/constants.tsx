
import React from 'react';
import { TeamMember, LeaveType } from './types';

export const TEAM_MEMBERS: TeamMember[] = [
  { id: '1', name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?u=alex' },
  { id: '2', name: 'Maria Garcia', avatar: 'https://i.pravatar.cc/150?u=maria' },
  { id: '3', name: 'James Smith', avatar: 'https://i.pravatar.cc/150?u=james' },
  { id: '4', name: 'Priya Patel', avatar: 'https://i.pravatar.cc/150?u=priya' },
  { id: '5', name: 'Kenji Tanaka', avatar: 'https://i.pravatar.cc/150?u=kenji' },
];

export const LEAVE_TYPE_DETAILS: Record<LeaveType, { color: string; short: string }> = {
  [LeaveType.FULL_DAY]: { color: 'bg-red-500', short: 'Leave' },
  [LeaveType.HALF_DAY]: { color: 'bg-amber-500', short: 'Half' },
  [LeaveType.WFH]: { color: 'bg-sky-500', short: 'WFH' },
};

export const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="m15 18-6-6 6-6" />
    </svg>
);

export const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="m9 18 6-6-6-6" />
    </svg>
);

export const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M3 6h18" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
);