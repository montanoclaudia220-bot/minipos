export default function Profile({ name, semestre, programa }: { name: string; semestre: string; programa: string }) {
  return (
    // Clases de Tailwind para crear la caja contenedora
    <div className="bg-slate-800 border border-slate-700 p-6 rounded-xl shadow-xl max-w-sm w-full text-white">
      <h2 className="text-xl font-bold text-sky-400 mb-4 border-b border-slate-700 pb-2 text-center">
        Perfil 
      </h2>
      <div className="space-y-2 text-sm md:text-base">
        <p><span className="font-semibold text-slate-400">Nombre:</span> {name}</p>
        <p><span className="font-semibold text-slate-400">Semestre:</span> {semestre}</p>
        <p><span className="font-semibold text-slate-400">Programa:</span> {programa}</p>
      </div>
    </div>
  )
}