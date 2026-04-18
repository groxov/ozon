import React from 'react';
import { RequestStatus, Priority } from '../../types';
import { STATUS_LABELS, STATUS_COLORS, PRIORITY_LABELS, PRIORITY_COLORS } from '../../constants';

interface StatusBadgeProps {
  status: RequestStatus;
  className?: string;
}

interface PriorityBadgeProps {
  priority: Priority;
  className?: string;
}

export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${STATUS_COLORS[status]} ${className}`} style={{ 
      paddingLeft: '1vw',
      paddingRight: '1vw',
      paddingTop: '0.4vh',
      paddingBottom: '0.4vh',
      fontSize: '0.9vw'
    }}>
      {STATUS_LABELS[status]}
    </span>
  );
}

export function PriorityBadge({ priority, className = '' }: PriorityBadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${PRIORITY_COLORS[priority]} ${className}`} style={{ 
      paddingLeft: '1vw',
      paddingRight: '1vw',
      paddingTop: '0.4vh',
      paddingBottom: '0.4vh',
      fontSize: '0.9vw'
    }}>
      {PRIORITY_LABELS[priority]}
    </span>
  );
}

