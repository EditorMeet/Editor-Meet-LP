import { ReactNode } from "react";

export interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Applicant {
  id: string;
  name: string;
  email: string;
  workStyle: string;
  expertise: string[];
  software: string[];
  portfolio: string;
  resume: string;
  hours: string[];
  hourlyRate: string;
  source: string;
  experience: string;
  interest: string;
  submittedAt: string;
}