
export enum LeaveType {
  FULL_DAY = 'Full Day',
  HALF_DAY = 'Half Day',
  WFH = 'Work From Home',
}

export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
}

export interface LeaveEntry {
  id: string;
  teamMemberId: string;
  date: string; // ISO string format: YYYY-MM-DD
  type: LeaveType;
}
