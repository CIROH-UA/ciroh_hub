import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { FiArrowLeft, FiTarget, FiAward, FiPackage, FiUsers } from 'react-icons/fi';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from '@site/src/pages/working-groups/styles.module.css';

// Items are plain strings, { title, description, url } objects, or arrays thereof
function Items({ items }) {
  // console.log(items)
  if (typeof items === 'string') return <li key={items}>{items}</li>;
  if (Array.isArray(items)) {
    return (
      <ul className="tw-mt-3 tw-space-y-2 tw-pl-5 tw-list-disc tw-text-[15px] tw-leading-relaxed tw-text-slate-700 dark:tw-text-slate-300">
        {items.map((i) => {return <Items items={i} />})}
      </ul>
    );
  }
  return (
    <li key={items.title}>
      {items.url ? (
        <a href={items.url} target="_blank" rel="noreferrer noopener">{items.title}</a>
      ) : (
        <strong>{items.title}</strong>
      )}
      {items.description ? <> — {items.description}</> : null}
    </li>
  );
}

function Section({ icon, title, items, emptyText }) {
  return (
    <section className="tw-mt-8 tw-rounded-2xl tw-border tw-border-slate-200/70 dark:tw-border-slate-700/70 tw-bg-white/70 dark:tw-bg-slate-900/50 tw-p-6">
      <h2 className="tw-flex tw-items-center tw-gap-2 tw-text-xl tw-font-bold tw-text-slate-900 dark:tw-text-white">
        {icon}
        {title}
      </h2>
      {items?.length ? (
        <Items items={items} />
      ) : (
        <p className="tw-mt-3 tw-italic tw-text-slate-600 dark:tw-text-slate-400">{emptyText}</p>
      )}
    </section>
  );
}

export default function WorkingGroupDetails({ group }) {
  const annual = group.annual ?? {};
  const { siteConfig } = useDocusaurusContext();
  const wgIntakeFormUrl = siteConfig?.customFields?.externalLinks?.wgIntakeForm || 'https://app.smartsheet.com/b/form/019f1f425a1d717180af65a76b9fa26f';
  return (
    <Layout title={group.title} description={group.description}>
      <main className="tw-pb-16">
        <div className="container tw-mt-8 tw-max-w-4xl">
          <Link to="/working-groups" className="tw-inline-flex tw-items-center tw-gap-2 tw-text-sm">
            <FiArrowLeft /> All Working Groups
          </Link>

          <h1 className="tw-mt-4 tw-text-4xl tw-font-black tw-tracking-tight tw-text-slate-900 dark:tw-text-white">
            {group.title}
          </h1>
          {group.description ? (
            <p className="tw-mt-4 tw-text-[16px] tw-leading-relaxed tw-text-slate-700 dark:tw-text-slate-300">
              {group.description}
            </p>
          ) : null}
          {group.leads?.length ? (
            <p className="tw-mt-3 tw-flex tw-flex-wrap tw-items-center tw-gap-2 tw-text-slate-700 dark:tw-text-slate-300">
              <FiUsers /> <strong>Lead:</strong> {group.leads.join('; ')}
            </p>
          ) : null}
          {annual.period ? (
            <p className="tw-mt-2 tw-text-sm tw-text-slate-600 dark:tw-text-slate-400">
              Reporting period: {annual.period}{annual.updated ? ` (updated ${annual.updated})` : ''}
            </p>
          ) : null}
          <a href={wgIntakeFormUrl} class={styles.primaryButtonStyle}>
            <svg className="tw-w-8 w-mr-4" viewBox="0 0 24 24" aria-hidden="true" focusable="false" role="img">
              <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M8.5 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
            Join Working Group
          </a>

          <Section icon={<FiTarget />} title="Objectives" items={annual.objectives} emptyText="Objectives will be posted soon." />
          <Section icon={<FiAward />} title="Accomplishments" items={annual.accomplishments} emptyText="Accomplishments will be posted soon." />
          <Section icon={<FiPackage />} title="Major Products" items={annual.products} emptyText="Major products will be posted soon." />
        </div>
      </main>
    </Layout>
  );
}
