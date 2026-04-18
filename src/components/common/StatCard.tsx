import React, { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  iconBgColor?: string;
  iconColor?: string;
}

export function StatCard({ 
  title, 
  value, 
  icon, 
  iconBgColor = 'bg-gradient-to-br from-purple-100 to-blue-100',
  iconColor = 'text-purple-600'
}: StatCardProps) {
  return (
    <div className="bg-white shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-purple-200 group" style={{ 
      borderRadius: '1.2vw',
      padding: '2vw'
    }}>
      <div className="flex items-start justify-between" style={{ gap: '1.5vw' }}>
        <div className="flex-1 min-w-0">
          <p className="text-gray-500 font-medium" style={{ fontSize: '1vw' }}>{title}</p>
          <p className="font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent group-hover:from-purple-600 group-hover:to-blue-600 transition-all duration-300" style={{ 
            fontSize: '3vw',
            marginTop: '0.8vh',
            lineHeight: '1.2'
          }}>
            {value}
          </p>
        </div>
        <div className={`${iconBgColor} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-sm`} style={{ 
          width: '5vw',
          height: '5vw',
          borderRadius: '1vw',
          marginLeft: '1.5vw',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className={iconColor} style={{ 
            width: '60%',
            height: '60%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );
}

