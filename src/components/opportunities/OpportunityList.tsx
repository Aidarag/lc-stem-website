import { ArrowUpRight, CalendarDays, Clock, Compass, GraduationCap } from 'lucide-react';
import { getOpportunities, type Category, type Department } from '@/data/opportunities';

interface OpportunityListProps {
  department: Department;
  category: Category;
}

export default function OpportunityList({ department, category }: OpportunityListProps) {
  const listings = getOpportunities(department.slug, category.slug);

  if (listings.length === 0) {
    return (
      <div className="border-2 border-dashed border-gray-200 bg-white p-10 text-center rounded-3xl shadow-sm">
        <Compass className="mx-auto h-10 w-10 text-gray-300" aria-hidden />
        <p className="mt-4 text-base text-gray-600">
          No {department.label} {category.noun} are currently listed.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {listings.map((o) => (
        <li
          key={o.id}
          className="flex flex-col gap-4 rounded-3xl border border-gray-200/90 bg-white p-6 shadow-lg hover:border-purple-300 transition-colors"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-purple-700">{o.organization}</p>
            <h3 className="font-serif text-xl font-extrabold text-gray-900 leading-snug">{o.title}</h3>
            <p className="text-sm leading-relaxed text-gray-600">{o.description}</p>
          </div>

          <dl className="space-y-3 border-t border-gray-100 pt-4 text-sm leading-relaxed">
            <Detail icon={GraduationCap} label="Eligibility" value={o.eligibility} />
            {o.deadline && <Detail icon={Clock} label="Deadline" value={o.deadline} />}
            {o.eventDate && <Detail icon={CalendarDays} label="Dates" value={o.eventDate} />}
          </dl>

          <a
            href={o.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${o.action}: ${o.title} (opens in a new tab)`}
            className="mt-auto inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-purple-600 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-purple-700 transition-colors"
          >
            {o.action} <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

function Detail({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" aria-hidden />
      <div>
        <dt className="font-semibold text-gray-900">{label}</dt>
        <dd className="text-gray-600">{value}</dd>
      </div>
    </div>
  );
}
