import { useState } from "react";
import { useCreateCustomer, useCustomers, useUpdateCustomer, useDeleteCustomer } from "../api/customers.queries";

export default function CustomersPage() {
    const { data = [], isLoading, isError, error, refetch } = useCustomers();
    const createMut = useCreateCustomer();
    const deleteMut = useDeleteCustomer();
    const updateMut = useUpdateCustomer();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);

    // 💡 1. Manejador unificado para Crear o Editar según el estado de editingId
    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        
        try {
            if (editingId !== null) {
                // Modo Edición: Se adapta a la estructura ({ id, dto }) que requiere tu hook
                await updateMut.mutateAsync({ 
                    id: editingId, 
                    dto: { fullName, email, phone } 
                });
                setEditingId(null);
            } else {
                // Modo Creación
                await createMut.mutateAsync({ fullName, email, phone });
            }
            
            // Limpiar inputs del formulario
            clearForm();
        } catch (err) {
            console.error("Error al procesar la solicitud:", err);
        }
    }

    // 💡 2. Función auxiliar para rellenar el formulario al hacer clic en Editar
    function startEdit(customer: any) {
        setEditingId(customer.id);
        setFullName(customer.fullName);
        setEmail(customer.email);
        setPhone(customer.phone);
    }

    // Función para cancelar la edición o limpiar el formulario
    function clearForm() {
        setEditingId(null);
        setFullName("");
        setEmail("");
        setPhone("");
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <header className="border-b bg-white">
                <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
                    <h1 className="text-xl font-semibold">Customers</h1>
                    <button className="rounded-lg border px-3 py-2" onClick={() => refetch()}>
                        Reintentar/Refrescar
                    </button>
                </div>
            </header>
            <main className="mx-auto max-w-5xl px-4 py-6 space-y-4">
                {/* Cambiado onSubmit a nuestra nueva función unificada */}
                <form onSubmit={onSubmit} className="rounded-xl border bg-white p-4 space-y-3">
                    <div className="flex justify-between items-center">
                        <p className="text-sm text-slate-600">
                            {/* 💡 Texto dinámico informativo */}
                            <b>{editingId ? "Mutation (PUT)" : "Mutation (POST)"}</b>: {editingId ? "actualiza los datos del cliente seleccionado." : "crea customer y luego invalida cache para refrescar listado."}
                        </p>
                        {/* 💡 Enlace para salir del modo edición si el usuario se arrepiente */}
                        {editingId && (
                            <button 
                                type="button" 
                                className="text-xs text-red-600 hover:underline"
                                onClick={clearForm}
                            >
                                Cancelar edición
                            </button>
                        )}
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium mb-1">Nombre</label>
                            <input
                                className="w-full rounded-lg border px-3 py-2"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input
                                className="w-full rounded-lg border px-3 py-2"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Telefono</label>
                            <input
                                type="number"
                                className="w-full rounded-lg border px-3 py-2"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    
                    {/* 💡 Estilo y texto dinámico para el botón principal de envío */}
                    <button
                        className={`rounded-lg px-4 py-2 text-white disabled:opacity-50 transition-colors ${editingId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-black'}`}
                        disabled={createMut.isPending || updateMut.isPending}
                    >
                        {editingId 
                            ? (updateMut.isPending ? "Guardando..." : "Guardar Cambios") 
                            : (createMut.isPending ? "Creando…" : "Crear")
                        }
                    </button>
                    
                    {createMut.isError && <p className="text-sm text-red-600">Error creando: {String(createMut.error)}</p>}
                    {updateMut.isError && <p className="text-sm text-red-600">Error actualizando: {String(updateMut.error)}</p>}
                </form>
                <div className="rounded-xl border bg-white">
                    <div className="p-4 border-b">
                        {isLoading && <p className="text-sm text-slate-600">Cargando…</p>}
                        {isError && <p className="text-sm text-red-600">Error: {String(error)}</p>}
                        {!isLoading && !isError && (
                            <p className="text-sm text-slate-600">{data.length} registro(s)</p>
                        )}
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-slate-50 text-left">
                                <tr>
                                    <th className="p-3">Nombre</th>
                                    <th className="p-3">Email</th>
                                    <th className="p-3">Telefono</th>
                                    {/* 💡 Aumentamos el tamaño de la columna para dar espacio a dos botones */}
                                    <th className="p-3 w-40">Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((c) => (
                                    <tr key={c.id} className="border-t">
                                        <td className="p-3">{c.fullName}</td>
                                        <td className="p-3">{c.email}</td>
                                        <td className="p-3">{c.phone}</td>
                                        <td className="p-3 flex gap-2">
                                            {/* 💡 3. Botón de Editar agregado a la celda de acciones */}
                                            <button
                                                className="rounded-md border border-blue-200 px-2 py-1 text-blue-600 hover:bg-blue-50 transition-colors"
                                                onClick={() => startEdit(c)}
                                            >
                                                Editar
                                            </button>
                                            <button
                                                className="rounded-md border px-2 py-1 hover:bg-slate-50 disabled:opacity-50 text-red-600 border-red-100"
                                                disabled={deleteMut.isPending}
                                                onClick={() => {
                                                    if (!confirm("¿Seguro que deseas borrar este customer?")) return;
                                                    deleteMut.mutate(c.id);
                                                }}
                                            >
                                                Borrar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {!isLoading && !isError && data.length === 0 && (
                                    <tr>
                                        <td className="p-6 text-center text-slate-500" colSpan={4}>
                                            No hay registros.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    {deleteMut.isError && (
                        <div className="p-4">
                            <p className="text-sm text-red-600">Error borrando: {String(deleteMut.error)}</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
