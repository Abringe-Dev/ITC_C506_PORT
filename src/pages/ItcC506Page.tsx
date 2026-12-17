import { PageHeader } from '../components/ui/PageHeader';
import { ArticleView } from '../components/ui/ArticleView';
import { itcC506Course } from '../data/itcC506';

export function ItcC506Page() {
  return (
    <div>
      <PageHeader
        eyebrow={`${itcC506Course.code} · ${itcC506Course.exerciseRef}`}
        title={`${itcC506Course.code}: ${itcC506Course.title}`}
        description={itcC506Course.institution}
      />

      <section id="article" aria-label="Featured Research Article">
        <ArticleView />
      </section>
    </div>
  );
}
