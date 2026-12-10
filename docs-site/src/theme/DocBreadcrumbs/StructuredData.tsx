import useBaseUrl from '@docusaurus/useBaseUrl';
import Original from '@theme-original/DocBreadcrumbs/StructuredData';
import type { Props } from '@theme/DocBreadcrumbs/StructuredData';

// Sidebar categories have no pages, so Docusaurus drops them and the BreadcrumbList is left with
// one item, which Google ignores. Lead with the docs home so every list has at least two.
export default function StructuredData(props: Props) {
  const home = useBaseUrl('/');
  return <Original breadcrumbs={[{ type: 'link', label: 'Docs', href: home }, ...props.breadcrumbs]} />;
}
