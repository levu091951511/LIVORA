import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, NotebookPen, Save } from 'lucide-react';
import { JournalEntry, JournalMood } from '../types/life';
import { addDays, formatRelativeDayVi, formatShortDateVi } from '../utils/dateUtils';

const MOODS: { id: JournalMood; emoji: string; label: string }[] = [
  { id: 'great', emoji: '😄', label: 'Tuyệt vời' },
  { id: 'good', emoji: '🙂', label: 'Ổn áp' },
  { id: 'okay', emoji: '😐', label: 'Bình thường' },
  { id: 'low', emoji: '😔', label: 'Hơi mệt' },
  { id: 'bad', emoji: '😣', label: 'Khó khăn' },
];

interface DailyJournalViewProps {
  entries: JournalEntry[];
  todayIso: string;
  onSave: (date: string, content: string, mood: JournalMood) => void;
}

export const DailyJournalView: React.FC<DailyJournalViewProps> = ({ entries, todayIso, onSave }) => {
  const [selectedDate, setSelectedDate] = useState(todayIso);
  const current = useMemo(() => entries.find((entry) => entry.date === selectedDate), [entries, selectedDate]);
  const [content, setContent] = useState('');
  const [mood, setMood] = useState<JournalMood>('good');

  useEffect(() => {
    setContent(current?.content || '');
    setMood(current?.mood || 'good');
  }, [current, selectedDate]);

  const isToday = selectedDate === todayIso;
  const canSave = content.trim().length > 0;

  return (
    <div className="max-w-3xl mx-auto lg:mx-0 space-y-4">
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
              <NotebookPen className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">Nhật ký hằng ngày</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Mỗi ngày một trang riêng, lưu ngay trên thiết bị của bạn.</p>
            </div>
          </div>
          {!isToday && <button type="button" onClick={() => setSelectedDate(todayIso)} className="min-h-[36px] px-3 rounded-xl text-xs font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/50">Hôm nay</button>}
        </div>

        <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-2">
          <button type="button" onClick={() => setSelectedDate((date) => addDays(date, -1))} aria-label="Ngày trước" className="min-w-[44px] min-h-[44px] rounded-xl text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"><ChevronLeft className="w-5 h-5 mx-auto" /></button>
          <div className="text-center"><p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{formatRelativeDayVi(selectedDate, todayIso)}</p><p className="font-mono-nums text-[11px] text-slate-500 dark:text-slate-400">{formatShortDateVi(selectedDate)}</p></div>
          <button type="button" onClick={() => setSelectedDate((date) => addDays(date, 1))} aria-label="Ngày sau" className="min-w-[44px] min-h-[44px] rounded-xl text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800"><ChevronRight className="w-5 h-5 mx-auto" /></button>
        </div>
        <label className="flex items-center justify-between gap-3 text-xs font-medium text-slate-600 dark:text-slate-300">Chọn ngày từ lịch <input type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} className="min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 font-mono-nums text-sm text-slate-900 dark:text-slate-100" /></label>

        <div className="space-y-2"><p className="text-xs font-medium text-slate-600 dark:text-slate-300">Hôm nay bạn thấy thế nào?</p><div className="flex flex-wrap gap-2">{MOODS.map((item) => <button key={item.id} type="button" onClick={() => setMood(item.id)} aria-pressed={mood === item.id} className={`min-h-[40px] px-3 rounded-xl text-xs font-medium border transition-colors ${mood === item.id ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}><span className="mr-1">{item.emoji}</span>{item.label}</button>)}</div></div>

        <div className="space-y-2"><label htmlFor="journal-content" className="text-xs font-medium text-slate-600 dark:text-slate-300">Điều gì đáng nhớ hôm nay?</label><textarea id="journal-content" value={content} onChange={(event) => setContent(event.target.value)} placeholder="Viết vài dòng cho chính mình..." rows={10} className="w-full resize-y rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600" /></div>
        <div className="flex items-center justify-between gap-3"><p className="text-[11px] text-slate-500 dark:text-slate-400">{current ? 'Cập nhật lần cuối: ' + new Date(current.updatedAt).toLocaleString('vi-VN') : 'Chưa có nhật ký cho ngày này.'}</p><button type="button" disabled={!canSave} onClick={() => onSave(selectedDate, content.trim(), mood)} className="min-h-[44px] px-4 rounded-xl bg-slate-900 dark:bg-teal-600 text-white text-xs font-semibold disabled:opacity-40 inline-flex items-center gap-1.5"><Save className="w-4 h-4" />Lưu nhật ký</button></div>
      </section>
    </div>
  );
};
