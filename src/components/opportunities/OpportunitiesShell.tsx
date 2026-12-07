import type { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight, Filter, Star } from 'lucide-react';
import { departments, type Category, type Department } from '@/data/opportunities';

interface OpportunitiesShellProps {
  department?: Department;
  category?: Category;
  intro: string;
  children: ReactNode;
}

const filterClass = (active: boolean) =>
  `inline-flex min-h-10 items-center rounded-full border px-4 py-1.5 font-mono text-xs font-bold transition-all ${
    active
      ? 'border-purple-500 bg-purple-600 text-white shadow-sm'
      : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 hover:border-purple-300'
  }`;

/** Hero and department filter shared by every /opportunities page. */
export default function OpportunitiesShell({ department, category, intro, children }: OpportunitiesShellProps) {
  return (
    <div className="focus-purple w-full bg-[#FAF9F6] pb-24 font-sans text-gray-700">
      {/* Inner pages use a shorter hero so listings show without much scrolling */}
      <section
        className={`relative hero-obsidian-bg border-b border-white/10 text-white text-center overflow-hidden ${
          department ? 'py-7 md:py-8' : 'pt-24 pb-16 md:pt-32 md:pb-24'
        }`}
      >
        <div className="absolute top-10 left-1/4 w-96 h-96 rounded-full bg-purple-600/15 blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 z-0 grid-pattern-dark opacity-30 pointer-events-none" />
        <div className={`relative z-10 mx-auto max-w-4xl px-6 ${department ? 'space-y-3' : 'space-y-5'}`}>
          {department ? (
            <nav aria-label="Breadcrumb">
              <ol className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full glass-pill-badge px-4 py-2 text-xs sm:text-sm text-purple-200">
                <li>
                  <Link href="/opportunities" className="underline-offset-4 hover:underline">Opportunities</Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                  {category ? (
                    <Link href={`/opportunities/${department.slug}`} className="underline-offset-4 hover:underline">
                      {department.label}
                    </Link>
                  ) : (
                    <span aria-current="page">{department.label}</span>
                  )}
                </li>
                {category && (
                  <li className="flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                    <span aria-current="page">{category.label}</span>
                  </li>
                )}
              </ol>
            </nav>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-full glass-pill-badge px-4 py-2 text-xs sm:text-sm text-purple-200">
              <Star className="h-4 w-4 text-purple-400 fill-purple-400" aria-hidden /> For LC STEM Students
            </div>
          )}
          <h1
            className={`font-serif font-extrabold tracking-tight text-white uppercase leading-none ${
              department ? 'text-3xl sm:text-4xl md:text-5xl' : 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl'
            }`}
          >
            {department ? `${department.label} ` : 'Student '}
            <span className="text-gradient-purple-pink">{category?.label ?? 'Opportunities'}</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base text-gray-200 leading-relaxed">{intro}</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pt-6">
        <nav
          aria-label="Departments"
          className="flex flex-wrap items-center gap-2 border border-gray-200/90 bg-white p-4 rounded-2xl shadow-sm"
        >
          <span className="font-mono text-xs uppercase tracking-wider text-gray-500 mr-1 flex items-center gap-1">
            <Filter className="h-3.5 w-3.5" aria-hidden /> Filter:
          </span>
          <Link href="/opportunities" aria-current={department ? undefined : 'page'} className={filterClass(!department)}>
            All
          </Link>
          {departments.map((d) => {
            const active = d.slug === department?.slug;
            return (
              // Switching department keeps the category the student is looking at
              <Link
                key={d.slug}
                href={`/opportunities/${d.slug}${category ? `/${category.slug}` : ''}`}
                aria-current={active ? 'page' : undefined}
                className={filterClass(active)}
              >
                {d.label}
              </Link>
            );
          })}
        </nav>
        {children}
      </div>
    </div>
  );
}
