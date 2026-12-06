import React from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Compass,
  Award,
  Users,
  ShieldCheck,
  HeartHandshake,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { siteMedia } from '../data/media';
import { companyData } from '../data/company';
import { SectionHeader } from '../components/common/SectionHeader';
import { RevealOnScroll } from '../components/common/RevealOnScroll';
import { PartnerCTA } from '../components/home/PartnerCTA';
import { SmartImage } from '../components/common/SmartImage';

const valueIcons = [Award, Users, ShieldCheck, HeartHandshake];

export const AboutPage: React.FC = () => {
  return (
    <>
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-forest-950 py-16 text-white sm:py-24">
        <div className="absolute inset-0 opacity-30">
          <SmartImage
            src={siteMedia.aboutHero.src}
            fallbackSrc={siteMedia.aboutHero.fallback}
            alt={siteMedia.aboutHero.alt}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container-site relative z-10">
          <SectionHeader
            eyebrow="À propos"
            title="Valoriser la terre sénégalaise et celles et ceux qui la cultivent"
            subtitle="Découvrez l’histoire, la mission, la vision et les valeurs fondatrices d’AgroMarket Sénégal."
            light
          />
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealOnScroll className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-sun-600">
                Notre histoire
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold text-forest-950 sm:text-4xl">
                {companyData.story.title}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-forest-800/85">
                {companyData.story.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl shadow-elevated">
                <SmartImage
                  src={siteMedia.aboutStory.src}
                  fallbackSrc={siteMedia.aboutStory.fallback}
                  alt={siteMedia.aboutStory.alt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-ivory-200/70">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <RevealOnScroll>
              <div className="h-full rounded-3xl border border-forest-100 bg-white p-8 shadow-soft sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-900 text-sun-300">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-semibold text-forest-950">
                  {companyData.mission.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-forest-800/85">
                  {companyData.mission.text}
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={90}>
              <div className="h-full rounded-3xl border border-forest-100 bg-forest-900 p-8 text-white shadow-soft sm:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-sun-300">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-semibold text-white">
                  {companyData.vision.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-forest-100/90">
                  {companyData.vision.text}
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 4 Values */}
      <section className="section-padding bg-white">
        <div className="container-site">
          <SectionHeader
            eyebrow="Nos valeurs"
            title="Quatre piliers qui guident chacune de nos actions"
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyData.values.map((val, idx) => {
              const Icon = valueIcons[idx % valueIcons.length];
              return (
                <RevealOnScroll key={val.id} delayMs={idx * 70}>
                  <div className="flex h-full flex-col rounded-3xl border border-forest-100 bg-ivory-100 p-7 transition hover:-translate-y-1 hover:bg-white hover:shadow-soft">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-100 text-forest-800">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-sun-600">
                      {val.accent}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-forest-950">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-forest-800/80">
                      {val.description}
                    </p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Commitment for Senegalese agriculture */}
      <section className="section-padding bg-forest-50">
        <div className="container-site">
          <RevealOnScroll>
            <div className="rounded-3xl border border-forest-200 bg-white p-8 shadow-soft sm:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-sun-600">
                    Impact territorial
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-forest-950">
                    {companyData.commitment.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-forest-800/80">
                    Nous croyons qu’une agriculture forte repose sur la
                    valorisation équitable des producteurs et la promotion des
                    savoir-faire locaux.
                  </p>
                  <Link
                    to="/producteurs"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest-800"
                  >
                    Découvrir nos producteurs
                    <ArrowRight className="h-4 w-4 text-sun-300" aria-hidden="true" />
                  </Link>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  {companyData.commitment.points.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 rounded-2xl border border-forest-100 bg-ivory-100 p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-leaf-600"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-relaxed text-forest-900">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <PartnerCTA />
    </>
  );
};
