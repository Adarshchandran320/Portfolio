import React, { useState } from 'react';
import { skills } from '../../data/skills';
import Tag from '../common/Tag';
import SplitText from '../effects/SplitText';

export default function SkillsGrid() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'All Stacks' },
    { id: 'web', label: 'Web & Systems' },
    { id: 'aiData', label: 'AI & Data' },
    { id: 'tools', label: 'Tools' },
  ];

  const categories = [
    {
      id: 'web',
      kicker: '01 • Web & Systems',
      title: 'Web & Backend Engineering',
      icon: 'dns',
      description:
        'Scalable RESTful APIs, relational data modeling, responsive frontend architecture, and cloud deployment on AWS.',
      items: skills.web,
      highlightTag: 'Django REST Framework',
      highlightBadge: 'DRF • Full Stack',
    },
    {
      id: 'aiData',
      kicker: '02 • Intelligence',
      title: 'AI & Data Science',
      icon: 'psychology',
      description:
        'Transforming unstructured knowledge into intelligent workflows with RAG, vector search, LLM integrations, and predictive ML models.',
      items: skills.aiData,
      highlightTag: 'RAG',
      highlightBadge: 'RAG • Vector Search',
    },
    {
      id: 'tools',
      kicker: '03 • Workflows',
      title: 'Developer Tools & Workflows',
      icon: 'build',
      description:
        'Disciplined version control, automated API contract testing, agile sprint tracking, and collaborative code reviews.',
      items: skills.tools,
      highlightTag: 'Git',
      highlightBadge: 'Git • Agile Sprints',
    },
  ];

  const visibleCategories =
    activeFilter === 'all'
      ? categories
      : categories.filter((cat) => cat.id === activeFilter);

  return (
    <section className="w-full flex flex-col gap-space-xl" aria-labelledby="skills-matrix-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
        <div>
          <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-1 font-bold">
            {'// 02 • ARSENAL'}
          </span>
          <SplitText
            as="h2"
            id="skills-matrix-heading"
            text="Technical Skills Matrix"
            className="font-headline text-2xl sm:text-3xl font-extrabold text-ink tracking-tight scroll-mt-24"
          />
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Skill category filter"
          className="flex flex-wrap items-center gap-1 bg-surface border border-ink p-1 rounded-full text-xs font-mono shadow-sm"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3 sm:px-4 py-1.5 rounded-full transition-all font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? 'bg-ink text-surface shadow-sm'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
        {visibleCategories.map((cat) => (
          <div
            key={cat.id}
            className="p-space-lg md:p-space-xl rounded-2xl bg-surface border border-grid-line hover:border-ink hover:shadow-[4px_4px_0px_0px_#111111] transition-all flex flex-col justify-between gap-space-lg group"
          >
            <div className="flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase font-extrabold text-ink tracking-wider">
                  {cat.kicker}
                </span>
                <div className="w-8 h-8 rounded-full bg-canvas border border-grid-line flex items-center justify-center text-ink group-hover:border-accent group-hover:text-accent transition-colors">
                  <span className="material-symbols-outlined text-[18px]">
                    {cat.icon}
                  </span>
                </div>
              </div>

              <h3 className="font-headline text-lg sm:text-xl font-extrabold text-ink">
                {cat.title}
              </h3>

              <p className="font-body text-xs sm:text-sm text-muted leading-relaxed">
                {cat.description}
              </p>

              <div className="flex flex-col gap-2 pt-space-xs">
                <span className="font-mono text-[11px] text-ink font-bold uppercase tracking-wider">
                  Verified Skills:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((skillItem) => {
                    const skillName = typeof skillItem === 'object' ? skillItem.name : skillItem;
                    const isKeySkill = skillName === cat.highlightTag;
                    return (
                      <Tag
                        key={skillName}
                        variant={isKeySkill ? 'accent' : 'default'}
                        size="sm"
                      >
                        {skillName}
                      </Tag>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-space-md bg-canvas border border-grid-line p-3 rounded-xl flex items-center justify-between">
              <span className="font-mono text-xs text-muted">Focus Area</span>
              <span className="font-mono text-xs text-ink font-bold">
                {cat.highlightBadge}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
