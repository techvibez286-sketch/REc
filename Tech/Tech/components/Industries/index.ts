import type { ComponentType } from 'react';
import { InformationTechnologyPage } from './InformationTechnology';
import { BFSIPage } from './Bfsi';
import { BpoKpoPage } from './BpoKpo';
import { HealthcarePage } from './Healthcare';
import { ManufacturingPage } from './Manufacturing';
import { RetailECommercePage } from './RetailECommerce';
import { LogisticsSupplyChainPage } from './LogisticsSupplyChain';
import { EducationPage } from './Education';
import { industries } from '@/lib/siteData';

export const industryPageBySlug: Record<string, ComponentType> = {
  'information-technology': InformationTechnologyPage,
  bfsi: BFSIPage,
  'bpo-kpo': BpoKpoPage,
  healthcare: HealthcarePage,
  manufacturing: ManufacturingPage,
  'retail-e-commerce': RetailECommercePage,
  'logistics-supply-chain': LogisticsSupplyChainPage,
  education: EducationPage,
};

export function getIndustrySlug(href: string): string {
  return href.replace(/^\/industries\//, '');
}

export function findIndustryBySlug(slug: string) {
  return industries.find((i) => getIndustrySlug(i.href) === slug);
}

export {
  InformationTechnologyPage,
  BFSIPage,
  BpoKpoPage,
  HealthcarePage,
  ManufacturingPage,
  RetailECommercePage,
  LogisticsSupplyChainPage,
  EducationPage,
};
