import { SearchBar } from '../ui/Fields';
import { CATEGORIES } from '../../data/constants';

export default function EventFilters({ q, setQ, category, setCategory, status, setStatus, showStatus = true }) {
  return (
    <div className="mb-6 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchBar value={q} onChange={setQ} placeholder="Search by event, NGO or place" className="flex-1" />
        {showStatus && (
          <select aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)} className="input w-full rounded-full sm:w-48">
            <option value="">All events</option><option value="upcoming">Upcoming</option><option value="completed">Completed</option>
          </select>
        )}
      </div>
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter by category">
        {['', ...CATEGORIES].map((c) => (
          <button key={c || 'all'} onClick={() => setCategory(c)} aria-pressed={category === c}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm transition ${category === c ? 'border-forest bg-forest text-cream' : 'border-cream-300 bg-white text-ink/75 hover:border-sage'}`}>
            {c || 'All causes'}
          </button>
        ))}
      </div>
    </div>
  );
}
