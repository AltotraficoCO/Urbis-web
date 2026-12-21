import type { Metadata } from 'next';
import Link from 'next/link';
import { WHATSAPP_URL } from '@/lib/sitio';
import s from './politica.module.css';

export const metadata: Metadata = {
  title: 'Política de tratamiento de datos personales · Urbis EU',
  description: 'Cómo Urbis EU recolecta, usa y protege los datos personales de quienes piden información del proyecto, conforme a la Ley 1581 de 2012.',
  alternates: { canonical: '/politica-de-datos' },
};

// Versión general mientras se completan los datos legales del responsable (pedido de Pedro, 2026-12-21).
export default function PoliticaDeDatos() {
  return (
    <main className={s.main}>
      <Link href="/" className={s.volver}>← Volver a Urbis EU</Link>
      <h1>Política de tratamiento de datos personales</h1>
      <p className={s.fecha}>Urbis EU · Vigente desde el 21 de diciembre de 2026</p>

      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li><strong>Responsable:</strong> el promotor del proyecto inmobiliario Urbis EU (en adelante, «Urbis EU»).</li>
        <li><strong>Domicilio del proyecto:</strong> Torices, Cartagena de Indias, Bolívar, entre la calle 43 (calle Bogotá) y la carrera 16.</li>
        <li><strong>Canales de contacto:</strong> WhatsApp y teléfono 316 767 9714, y el sitio web www.urbiseu.com.</li>
      </ul>

      <h2>2. Marco legal</h2>
      <p>Esta política se adopta en cumplimiento del artículo 15 de la Constitución Política de Colombia, la Ley 1581 de 2012, el Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015) y las demás normas que los modifiquen o complementen.</p>

      <h2>3. Datos que recolectamos</h2>
      <p>A través del sitio web, los formularios de anuncios en Facebook e Instagram (Meta), los anuncios de Google, WhatsApp, llamadas y la sala de ventas podemos recolectar:</p>
      <ul>
        <li>Datos de identificación y contacto: nombre completo, ciudad, número de teléfono o WhatsApp y correo electrónico.</li>
        <li>Información sobre tu interés de compra, como el plazo en el que piensas comprar vivienda.</li>
        <li>Información de navegación e interacción con nuestros anuncios y sitio web (cookies y herramientas de medición).</li>
      </ul>
      <p>No solicitamos datos sensibles. Si en algún caso fuera necesario, pediremos tu autorización expresa y te informaremos que su entrega es facultativa.</p>

      <h2>4. Finalidades del tratamiento</h2>
      <ul>
        <li>Contactarte para darte información sobre el proyecto Urbis EU: apartamentos, valores, disponibilidad, planes de pago, separación y visitas.</li>
        <li>Brindarte asesoría comercial durante el proceso de separación, compra y financiación.</li>
        <li>Enviarte información comercial y publicitaria sobre Urbis EU por teléfono, WhatsApp, SMS o correo electrónico.</li>
        <li>Medir y mejorar nuestras campañas publicitarias y la atención a clientes.</li>
        <li>Atender consultas, peticiones, quejas y reclamos.</li>
        <li>Cumplir obligaciones legales y contractuales.</li>
      </ul>

      <h2>5. Encargados y transferencia de datos</h2>
      <p>Para cumplir estas finalidades, tus datos podrán ser compartidos con terceros que actúan como encargados del tratamiento, bajo deber de confidencialidad:</p>
      <ul>
        <li>Araújo y Segovia S.A., corredor inmobiliario del proyecto.</li>
        <li>Las empresas que participan en la gerencia, el mercadeo y la comercialización del proyecto.</li>
        <li>Proveedores de tecnología, mercadeo y publicidad digital, como Meta Platforms y Google, y proveedores de CRM y mensajería.</li>
      </ul>
      <p>Algunos de estos proveedores pueden almacenar datos fuera de Colombia. En esos casos se exigirán niveles adecuados de protección conforme a la ley.</p>

      <h2>6. Derechos del titular</h2>
      <p>Como titular de los datos tienes derecho a:</p>
      <ul>
        <li>Conocer, actualizar y rectificar tus datos personales.</li>
        <li>Solicitar prueba de la autorización otorgada.</li>
        <li>Ser informado sobre el uso que se ha dado a tus datos.</li>
        <li>Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por infracciones a la ley.</li>
        <li>Revocar la autorización y solicitar la supresión de tus datos cuando no exista un deber legal o contractual de conservarlos.</li>
        <li>Acceder en forma gratuita a tus datos personales.</li>
      </ul>

      <h2>7. Cómo ejercer tus derechos</h2>
      <p>
        Puedes enviar tu solicitud por{' '}
        {WHATSAPP_URL ? <a href={WHATSAPP_URL} target="_blank" rel="noopener">WhatsApp al 316 767 9714</a> : 'WhatsApp al 316 767 9714'}
        , indicando tu nombre, número de identificación, datos de contacto y la descripción de tu solicitud.
      </p>
      <ul>
        <li><strong>Consultas:</strong> se responderán en un plazo máximo de diez (10) días hábiles desde su recibo. Si no es posible, te informaremos el motivo y la nueva fecha, que no superará cinco (5) días hábiles adicionales.</li>
        <li><strong>Reclamos</strong> (corrección, actualización, supresión o revocatoria): se responderán en un plazo máximo de quince (15) días hábiles desde su recibo. Si no es posible, te informaremos el motivo y la nueva fecha, que no superará ocho (8) días hábiles adicionales. Si el reclamo está incompleto, te pediremos completarlo dentro de los cinco (5) días siguientes; si pasan dos (2) meses sin respuesta, se entenderá desistido.</li>
      </ul>

      <h2>8. Autorización</h2>
      <p>Al diligenciar nuestros formularios, en el sitio web o en anuncios de Meta y Google, autorizas de manera previa, expresa e informada a Urbis EU para tratar tus datos conforme a esta política.</p>

      <h2>9. Seguridad y conservación</h2>
      <p>Adoptamos medidas técnicas, humanas y administrativas razonables para proteger tus datos contra pérdida, consulta, uso o acceso no autorizado. Los datos se conservarán durante el tiempo necesario para cumplir las finalidades descritas y las obligaciones legales aplicables.</p>

      <h2>10. Vigencia</h2>
      <p>Esta política rige a partir del 21 de diciembre de 2026. Cualquier cambio sustancial será informado en www.urbiseu.com.</p>
    </main>
  );
}
