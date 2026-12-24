import type { PreguntaFrecuente } from '@/lib/atos-seo';
import s from './Recorrido.module.css';

export default function Preguntas({ faq }: { faq: PreguntaFrecuente[] }) {
  return faq.map(f => (
    <details key={f.pregunta} className={s.faq}>
      <summary>{f.pregunta}</summary>
      <p>{f.respuesta}</p>
    </details>
  ));
}
