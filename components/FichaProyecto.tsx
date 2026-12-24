import { FICHA_PROYECTO } from '@/lib/proyecto';
import s from './Recorrido.module.css';

export default function FichaProyecto() {
  return (
    <dl className={`${s.ficha} ${s.fichaProyecto}`}>
      {FICHA_PROYECTO.map(([dato, valor]) => <div key={dato}><dt>{dato}</dt><dd>{valor}</dd></div>)}
    </dl>
  );
}
