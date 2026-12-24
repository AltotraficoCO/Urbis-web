# SEO gestionado por AT OS

`seo.json` lo escribe **AT OS** (Ignacio, el agente de SEO de Altotráfico) cuando
se aprueba un cambio: título, descripción y preguntas frecuentes de cada ruta. Cada cambio llega como PR a `main` y Vercel lo publica.

- No edites a mano lo que quieras conservar: el próximo cambio aprobado lo pisa.
- El código solo lo **lee** (`lib/atos-seo.ts`). Las preguntas frecuentes **se ven
  en la página** y el schema FAQPage repite las mismas: revisa su texto como
  cualquier otro texto público. El diseño y los demás textos no se tocan desde AT OS.
- Si una ruta no está en el archivo, se usan los valores por defecto del layout.
