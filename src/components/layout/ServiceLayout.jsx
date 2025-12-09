export default function ServiceLayout({
  title,
  children,
  description,
  breadcrumb,
}) {
  return (
    <div className="bg-white min-h-screen flex flex-col mt-8">
      <main className="flex-1 pt-28 pb-20 px-6 lg:px-20">
        {/* Breadcrumb (si existe) */}
        {breadcrumb && (
          <div className="max-w-7xl mx-auto mb-6">{breadcrumb}</div>
        )}

        {/* Encabezado común */}
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 uppercase tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl mx-auto text-gray-600 mt-4 leading-relaxed">
              {description}
            </p>
          )}
          <div className="mx-auto mt-4 w-24 h-1 bg-orange-600"></div>
        </section>

        {/* Contenido personalizado del servicio */}
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
