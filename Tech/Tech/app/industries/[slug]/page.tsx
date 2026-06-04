import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { industryPageBySlug, findIndustryBySlug } from '@/components/Industries';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return Object.keys(industryPageBySlug).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const industry = findIndustryBySlug(params.slug);

  if (!industry) {
    return {
      title: 'Industry Not Found | TECHYVIBEZ CAREER',
      description: 'The requested industry page could not be found.',
    };
  }

  return {
    title: `${industry.name} Recruitment | TECHYVIBEZ CAREER`,
    description: industry.heroDescription,
    keywords: [
      `${industry.name} recruitment`,
      `${industry.name} staffing`,
      `${industry.name} jobs`,
      `hire ${industry.name} talent`,
      'Techyvibez Career',
      'recruitment agency India',
      'staffing solutions',
      ...industry.skillsTech,
      ...industry.keyRoles.map((role) => role.name),
    ],
    openGraph: {
      title: `${industry.name} Recruitment | TECHYVIBEZ CAREER`,
      description: industry.heroDescription,
      url: `https://www.techyvibezcareer.com/industries/${params.slug}`,
      siteName: 'TECHYVIBEZ CAREER',
      type: 'website',
    },
  };
}

export default function IndustryRoutePage({ params }: Props) {
  const PageComponent = industryPageBySlug[params.slug];

  if (!PageComponent) {
    notFound();
  }

  return <PageComponent />;
}
