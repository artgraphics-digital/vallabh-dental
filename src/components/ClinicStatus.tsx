'use client';

import { Clock } from 'lucide-react';
import { useEffect, useState, useSyncExternalStore } from 'react';

const emptySubscribe = () => () => {};

export default function ClinicStatus() {
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [isOpen, setIsOpen] = useState(false);
  const [statusTitle, setStatusTitle] = useState('Open Today');
  const [statusSubtitle, setStatusSubtitle] = useState('4:30 PM - 8:00 PM');

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 is Sunday, 1 is Monday, ..., 6 is Saturday
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const currentTime = hours + minutes / 60;

      let open = false;
      let title = 'Closed Today';
      let subtitle = '';

      // Friday - Closed
      if (day === 5) {
        title = 'Closed Today';
        subtitle = 'Opens Sat at 4:30 PM';
      } 
      // Sunday (11:00 AM - 2:00 PM)
      else if (day === 0) {
        subtitle = '11:00 AM - 2:00 PM';
        if (currentTime >= 11 && currentTime < 14) {
          open = true;
          title = 'Open Now';
        } else if (currentTime < 11) {
          title = 'Opens Today';
          subtitle = 'Opens at 11:00 AM';
        } else {
          title = 'Closed Now';
          subtitle = 'Opens Mon at 4:30 PM';
        }
      }
      // Monday to Thursday & Saturday (4:30 PM - 8:00 PM)
      else {
        subtitle = '4:30 PM - 8:00 PM';
        if (currentTime >= 16.5 && currentTime < 20) {
          open = true;
          title = 'Open Now';
        } else if (currentTime < 16.5) {
          title = 'Opens Today';
          subtitle = 'Opens at 4:30 PM';
        } else {
          title = 'Closed Now';
          if (day === 4) {
            subtitle = 'Closed Fri • Opens Sat 4:30 PM';
          } else if (day === 6) {
            subtitle = 'Opens Sun at 11:00 AM';
          }
        }
      }

      setIsOpen(open);
      setStatusTitle(title);
      setStatusSubtitle(subtitle);
    };

    updateStatus();
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2.5 min-w-[130px]">
      <div 
        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
          mounted && isOpen 
            ? 'bg-emerald-50 text-emerald-600 border-emerald-200/80' 
            : 'bg-slate-100 text-slate-500 border-slate-200/60'
        }`}
      >
        <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
      </div>
      <div className="min-w-0">
        <p className="font-bold text-xs sm:text-sm text-slate-900 leading-tight truncate">
          {statusTitle}
        </p>
        <p className="text-[11px] sm:text-xs text-slate-500 truncate">
          {statusSubtitle}
        </p>
      </div>
    </div>
  );
}
