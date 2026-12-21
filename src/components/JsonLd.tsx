// Datos estructurados en la página (recomendación de Next: <script> en layout o page).
// Se escapa "<" para que ningún texto pueda cerrar la etiqueta.
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
