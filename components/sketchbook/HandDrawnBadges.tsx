import React from 'react';

const INK = '#242834';
const DKV_BLUE = '#00447c';
const DKV_ORANGE = '#ef8a00';
const CLOUDCOPS_BLUE = '#3b5399';
const VW_BLUE = '#1d4ed8';
const ASTON_PURPLE = '#6d28d9';
const AWS_ORANGE = '#f59e0b';
const AWS_TEAL = '#0f766e';
const AZURE_BLUE = '#0284c7';
const K8S_BLUE = '#2563eb';
const GOLD = '#eab308';
const PORSCHE_RED = '#c81e1e';
const ARMY_OLIVE = '#3f6212';

interface BadgeProps {
  className?: string;
}

/** Hand-drawn mini emblems for Experience Ledger rows */
export function ExperienceBadge({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'dkv-mobility-platform-devops':
      return (
        <svg viewBox="0 0 48 36" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          {/* DKV orange-bordered white oval + bold italic blue DKV */}
          <path
            d="M 4 18 C 4 6, 44 6, 44 18 C 44 30, 4 30, 4 18 Z"
            fill="rgba(239, 138, 0, 0.14)"
            stroke={DKV_ORANGE}
            strokeWidth={2.2}
          />
          <path
            d="M 7 18 C 7 9.5, 41 9.5, 41 18 C 41 26.5, 7 26.5, 7 18 Z"
            fill="#ffffff"
            stroke={DKV_ORANGE}
            strokeWidth={1.1}
          />
          <text
            x="24"
            y="22.5"
            textAnchor="middle"
            fontFamily="var(--font-display), Georgia, serif"
            fontSize="13.5"
            fontWeight="800"
            fontStyle="italic"
            fill={DKV_BLUE}
          >
            DKV
          </text>
        </svg>
      );

    case 'cloudcops-devops-engineer':
      return (
        <svg viewBox="0 0 48 40" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          {/* Interlocking indigo CC cloud */}
          <path
            d="M 22 20 C 17 14, 7 17, 8 25 C 9 32, 18 34, 24 29"
            fill="rgba(59, 83, 153, 0.14)"
            stroke={CLOUDCOPS_BLUE}
            strokeWidth={2.5}
          />
          <path
            d="M 14 16 C 16 10, 27 10, 30 16"
            fill="none"
            stroke={CLOUDCOPS_BLUE}
            strokeWidth={2.3}
          />
          <path
            d="M 38 20 C 33 14, 23 17, 24 25 C 25 32, 34 34, 39 28"
            fill="rgba(59, 83, 153, 0.14)"
            stroke={CLOUDCOPS_BLUE}
            strokeWidth={2.5}
          />
          {/* Tiny policeman cap perched on top */}
          <g transform="rotate(-8 23 10)">
            <path d="M 15 12 L 18 6 L 29 6 L 32 12 Z" fill={CLOUDCOPS_BLUE} stroke={INK} strokeWidth={1.3} />
            <path d="M 13 12 Q 23.5 10 34 12" fill="none" stroke={INK} strokeWidth={1.6} />
            <circle cx="23.5" cy="9" r="1.4" fill={GOLD} stroke="none" />
          </g>
        </svg>
      );

    case 'seame-devops-engineer':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          {/* Hand-drawn VW blue circle emblem */}
          <circle cx="20" cy="20" r="16.5" fill="rgba(29, 78, 216, 0.10)" stroke={VW_BLUE} strokeWidth={2.1} />
          <path d="M 12.2 10 L 20 19.6 L 27.8 10" fill="none" stroke={VW_BLUE} strokeWidth={2.2} />
          <path d="M 8.8 16.5 L 15.2 29.2 L 20 21.8 L 24.8 29.2 L 31.2 16.5" fill="none" stroke={VW_BLUE} strokeWidth={2.2} />
        </svg>
      );

    case '42seoul-student-council-president':
      return (
        <svg viewBox="0 0 44 38" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          {/* Hand-sketched École 42 angular stencil mark */}
          <rect
            x="2.5"
            y="3"
            width="39"
            height="32"
            rx="6"
            fill="rgba(186, 164, 255, 0.18)"
            stroke={INK}
            strokeWidth={1.5}
            strokeDasharray="4 2.5"
          />
          {/* Iconic geometric "4" */}
          <path d="M 18 9 L 8 20.5 L 19.5 20.5 M 18 15 L 18 29" fill="none" stroke={INK} strokeWidth={2.9} />
          {/* Iconic geometric "2" */}
          <path d="M 24 14 L 29.5 9.5 L 35 14 L 24.5 24 L 24.5 28.5 L 35.5 28.5" fill="none" stroke={ASTON_PURPLE} strokeWidth={2.8} />
        </svg>
      );

    case 'army-aviation-flight-engineer':
      return (
        <svg viewBox="0 0 48 38" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          {/* ROK Army Aviation winged badge (spread wings + propeller/star center) */}
          {/* Left wing */}
          <path
            d="M 19 20 L 4 14 Q 6 19 10 21 L 6 23 Q 11 25 18 24 Z"
            fill="rgba(234, 179, 8, 0.24)"
            stroke={ARMY_OLIVE}
            strokeWidth={1.7}
          />
          {/* Right wing */}
          <path
            d="M 29 20 L 44 14 Q 42 19 38 21 L 42 23 Q 37 25 30 24 Z"
            fill="rgba(234, 179, 8, 0.24)"
            stroke={ARMY_OLIVE}
            strokeWidth={1.7}
          />
          {/* Vertical rotor / propeller blade behind shield */}
          <path d="M 24 6 L 24 32" stroke={INK} strokeWidth={2.1} />
          <path d="M 19 9 L 29 9" stroke={INK} strokeWidth={1.5} />
          {/* Center shield with star */}
          <path
            d="M 19 15 L 29 15 L 28.5 24.5 Q 24 28.5 19.5 24.5 Z"
            fill="#ffffff"
            stroke={ARMY_OLIVE}
            strokeWidth={1.8}
          />
          <circle cx="24" cy="20.5" r="2.2" fill={GOLD} stroke={ARMY_OLIVE} strokeWidth={1} />
        </svg>
      );

    default:
      return null;
  }
}

/** Hand-drawn Aston University triangle crest + graduation cap */
export function AstonBadge({ className }: BadgeProps) {
  return (
    <svg viewBox="0 0 42 42" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      {/* Official Aston University purple triangular emblem */}
      <path
        d="M 21 5 L 36 33 L 6 33 Z"
        fill="rgba(109, 40, 217, 0.14)"
        stroke={ASTON_PURPLE}
        strokeWidth={2.1}
      />
      <path
        d="M 21 13 L 29 28 L 13 28 Z"
        fill="#ffffff"
        stroke={ASTON_PURPLE}
        strokeWidth={1.6}
      />
      {/* Tiny gold accent chevron inside */}
      <path d="M 16.5 25 L 21 18.5 L 25.5 25" fill="none" stroke={GOLD} strokeWidth={2.0} />
    </svg>
  );
}

/** Hand-drawn official-style mini badges for Credentials cards */
export function CredentialBadge({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'aws-devops-professional':
      return (
        <svg viewBox="0 0 42 44" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          {/* AWS Professional hexagon badge */}
          <path
            d="M 21 3 L 36 11.5 L 36 30.5 L 21 39 L 6 30.5 L 6 11.5 Z"
            fill="rgba(15, 118, 110, 0.12)"
            stroke={AWS_TEAL}
            strokeWidth={2.0}
          />
          <text
            x="21"
            y="20"
            textAnchor="middle"
            fontFamily="var(--font-hand), cursive"
            fontSize="10.5"
            fontWeight="700"
            fill={INK}
          >
            aws
          </text>
          {/* Iconic AWS orange smile arrow */}
          <path d="M 12 24.5 Q 21 30.5 30 24" fill="none" stroke={AWS_ORANGE} strokeWidth={2.2} />
          <path d="M 27.5 22.8 L 30.8 23.8 L 29.2 27" fill="none" stroke={AWS_ORANGE} strokeWidth={1.9} />
        </svg>
      );

    case 'azure-solution-architect-expert':
      return (
        <svg viewBox="0 0 42 44" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          {/* Microsoft Certified Expert shield + 3 gold stars */}
          <path
            d="M 7 6 L 35 6 L 35 26 Q 21 38 7 26 Z"
            fill="rgba(2, 132, 199, 0.12)"
            stroke={AZURE_BLUE}
            strokeWidth={2.0}
          />
          {/* Mini hand-drawn Azure "A" prism */}
          <path d="M 15 21 L 20.5 11 L 26.5 21 L 19 21 L 21.5 16.5" fill="none" stroke={AZURE_BLUE} strokeWidth={2.1} />
          {/* 3 Expert stars */}
          <circle cx="14.5" cy="27.5" r="1.9" fill={GOLD} stroke={INK} strokeWidth={0.8} />
          <circle cx="21" cy="29.5" r="2.1" fill={GOLD} stroke={INK} strokeWidth={0.8} />
          <circle cx="27.5" cy="27.5" r="1.9" fill={GOLD} stroke={INK} strokeWidth={0.8} />
        </svg>
      );

    case 'kubernetes-cka':
      return (
        <svg viewBox="0 0 42 42" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          {/* Hand-drawn Kubernetes heptagon/circle helm wheel */}
          <circle cx="21" cy="21" r="15.5" fill="rgba(37, 99, 235, 0.11)" stroke={K8S_BLUE} strokeWidth={2.0} />
          <circle cx="21" cy="21" r="4.8" fill="#ffffff" stroke={K8S_BLUE} strokeWidth={1.8} />
          {/* 7 helm spokes */}
          <path
            d="M 21 5.5 L 21 16 M 33 11.5 L 24.8 18 M 36 24.5 L 25.6 22.1 M 28 35 L 23.1 25.3 M 14 35 L 18.9 25.3 M 6 24.5 L 16.4 22.1 M 9 11.5 L 17.2 18"
            stroke={K8S_BLUE}
            strokeWidth={1.85}
          />
        </svg>
      );

    case 'azure-administrator-associate':
      return (
        <svg viewBox="0 0 42 44" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          {/* Microsoft Certified Associate shield + 2 stars */}
          <path
            d="M 7 6 L 35 6 L 35 26 Q 21 38 7 26 Z"
            fill="rgba(14, 165, 233, 0.12)"
            stroke={AZURE_BLUE}
            strokeWidth={2.0}
          />
          <path d="M 15 21 L 20.5 11 L 26.5 21 L 19 21 L 21.5 16.5" fill="none" stroke={AZURE_BLUE} strokeWidth={2.1} />
          {/* 2 Associate stars */}
          <circle cx="17.5" cy="28" r="2.0" fill={GOLD} stroke={INK} strokeWidth={0.8} />
          <circle cx="24.5" cy="28" r="2.0" fill={GOLD} stroke={INK} strokeWidth={0.8} />
        </svg>
      );

    case 'porsche-digital-campus-challenge-2025':
      return (
        <svg viewBox="0 0 40 44" className={className} aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
          {/* Iconic Porsche crest shield sketch (gold field + red/black stripes + tiny center crest) */}
          <path
            d="M 7 5 L 33 5 L 32 25 Q 20 39 8 25 Z"
            fill="rgba(234, 179, 8, 0.28)"
            stroke={INK}
            strokeWidth={1.9}
          />
          {/* Top-right & bottom-left crimson stripes */}
          <path d="M 20 11 L 31 11 M 20 16 L 31 16" stroke={PORSCHE_RED} strokeWidth={2.2} />
          <path d="M 9 23 L 19 23 M 10 27.5 L 19 27.5" stroke={PORSCHE_RED} strokeWidth={2.2} />
          {/* Top-left & bottom-right antler lines */}
          <path d="M 10 12 Q 14 10 17 13 M 10 16 Q 14 14 17 17" stroke={INK} strokeWidth={1.5} fill="none" />
          <path d="M 22 24 Q 26 22 29 25 M 22 28 Q 25 27 28 29" stroke={INK} strokeWidth={1.5} fill="none" />
          {/* Center Stuttgart inner crest */}
          <path d="M 16.5 17 L 23.5 17 L 23 23.5 Q 20 26.5 17 23.5 Z" fill="#ffffff" stroke={INK} strokeWidth={1.3} />
          <circle cx="20" cy="20.8" r="1.6" fill={INK} stroke="none" />
        </svg>
      );

    default:
      return null;
  }
}
