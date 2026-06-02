export interface SubLink {
  label: string;
  href: string;
  icon?: string;
}

export interface NavLink {
  label: string;
  href?: string;
  dropdown?: SubLink[];
}

export interface Stat {
  value: number | string;
  suffix: string;
  prefix?: string;
  label: string;
  icon: string;
  color: string;
}

export interface Service {
  icon: string;
  title: string;
  desc: string;
  color: string;
  tags: string[];
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Certification {
  name: string;
  icon: string;
  desc: string;
  color: string;
}

export interface WhyUs {
  icon: string;
  title: string;
  desc: string;
}

export interface CaseStudy {
  client: string;
  industry: string;
  result: string;
  metric1: { label: string; value: string };
  metric2: { label: string; value: string };
  tags: string[];
  color: string;
}

export interface HeroFeature {
  icon: string;
  label: string;
}
