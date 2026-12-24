import Landing from '@/components/Landing';
import { faqJsonLd } from '@/lib/atos-seo';
import { proyectoJsonLd } from '@/lib/proyecto-schema';

export default function Home() {
  const faq = faqJsonLd('/');
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: proyectoJsonLd() }} />
      {faq && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faq }} />}
      <Landing />
    </>
  );
}
