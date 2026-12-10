import Head from '@docusaurus/Head';
import Original from '@theme-original/DocTagsListPage';
import type { ComponentProps } from 'react';

// Tag pages are thin lists of links: keep them out of search results, let crawlers follow the links.
export default function DocTagsListPage(props: ComponentProps<typeof Original>) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <Original {...props} />
    </>
  );
}
