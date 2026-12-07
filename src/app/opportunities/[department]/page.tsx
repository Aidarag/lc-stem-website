import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import OpportunitiesShell from '@/components/opportunities/OpportunitiesShell';
import OpportunityList from '@/components/opportunities/OpportunityList';
import { categories, departments } from '@/data/opportunities';

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return departments.map((d) => ({ department: d.slug }));
}

type DepartmentPageProps = {
  params: Promise<{ department: string }>;
};

export async function generateMetadata({ params }: DepartmentPageProps): Promise<Metadata> {
  const { department: slug } = await params;
  const department = departments.find((d) => d.slug === slug);
  if (!department) return {};
  return {
    title: `${department.label} Opportunities`,
    description: `Internships, scholarships, hackathons, research, and conferences for ${department.name} students at Livingstone College.`,
  };
}

export default async function DepartmentPage({ params }: DepartmentPageProps) {
  const { department: slug } = await params;
  const department = departments.find((d) => d.slug === slug);
  if (!department) notFound();

  return (
    <OpportunitiesShell department={department} intro={`Current opportunities for ${department.name} students.`}>
      <nav aria-label="Jump to a section" className="flex flex-wrap items-center gap-2 pt-4">
        <span className="mr-1 font-mono text-xs uppercase tracking-wider text-gray-500">Jump to:</span>
        {categories.map((category) => (
          <a
            key={category.slug}
            href={`#${category.slug}`}
            className="inline-flex min-h-10 items-center rounded-full border border-purple-200 bg-purple-50 px-4 py-1.5 font-mono text-xs font-bold text-purple-700 hover:bg-purple-100 transition-colors"
          >
            {category.label}
          </a>
        ))}
      </nav>

      {categories.map((category) => (
        <section
          key={category.slug}
          id={category.slug}
          aria-labelledby={`${category.slug}-heading`}
          className="scroll-mt-20 pt-10"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <h2 id={`${category.slug}-heading`} className="font-serif text-2xl sm:text-3xl font-extrabold text-gray-900">
              {category.label}
            </h2>
            <Link
              href={`/opportunities/${department.slug}/${category.slug}`}
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-purple-700 hover:text-purple-900 transition-colors"
            >
              Only {department.label} {category.label.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <OpportunityList department={department} category={category} />
        </section>
      ))}
    </OpportunitiesShell>
  );
}
