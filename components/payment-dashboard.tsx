"use client";

import { useMemo, useState } from "react";

type PaymentStatus = "paid" | "due";
type FilterStatus = "all" | PaymentStatus;

type Student = {
  id: number;
  name: string;
  group: string;
  phone: string;
  fee: number;
  status: PaymentStatus;
};

const initialStudents: Student[] = [
  {
    id: 1,
    name: "Sofía Martínez",
    group: "Mini Fútbol",
    phone: "5491123456789",
    fee: 28000,
    status: "paid"
  },
  {
    id: 2,
    name: "Tomás Fernández",
    group: "Patín Inicial",
    phone: "5491134567890",
    fee: 24000,
    status: "due"
  },
  {
    id: 3,
    name: "Valentina Gómez",
    group: "Hockey Sub 12",
    phone: "5491145678901",
    fee: 31000,
    status: "paid"
  },
  {
    id: 4,
    name: "Benjamín López",
    group: "Taekwondo Kids",
    phone: "5491156789012",
    fee: 29500,
    status: "due"
  },
  {
    id: 5,
    name: "Emma Ruiz",
    group: "Gimnasia Artística",
    phone: "5491167890123",
    fee: 32000,
    status: "due"
  },
  {
    id: 6,
    name: "Joaquín Díaz",
    group: "Básquet U13",
    phone: "5491178901234",
    fee: 30000,
    status: "paid"
  }
];

const filterOptions: { value: FilterStatus; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "paid", label: "Pagados" },
  { value: "due", label: "Deudores" }
];

const currencyFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0
});

const WHATSAPP_MESSAGES = {
  due: (student: Student) =>
    `Hola ${student.name}, te escribo por la cuota pendiente de ${currencyFormatter.format(student.fee)} de ${student.group}. ¿Podés regularizarla hoy? Si querés, te paso los datos de pago.`,
  paid: (student: Student) =>
    `Hola ${student.name}, registramos tu cuota de ${student.group} como abonada. Gracias por ponerte al día.`
};

function buildWhatsAppLink(student: Student) {
  const message =
    student.status === "due"
      ? WHATSAPP_MESSAGES.due(student)
      : WHATSAPP_MESSAGES.paid(student);

  return `https://wa.me/${student.phone}?text=${encodeURIComponent(message)}`;
}

function statusCopy(status: PaymentStatus) {
  return status === "paid" ? "Al día" : "Adeuda";
}

function toggleLabel(status: PaymentStatus) {
  return status === "paid" ? "Marcar como adeudado" : "Marcar como pagado";
}

function SummaryCard({
  title,
  value,
  highlight
}: {
  title: string;
  value: number;
  highlight?: "danger";
}) {
  return (
    <article
      className={`rounded-2xl border p-4 shadow-panel sm:p-5 ${
        highlight === "danger"
          ? "border-rose-200 bg-rose-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
        {title}
      </p>
      <p
        className={`mt-2 text-3xl font-semibold tracking-tight ${
          highlight === "danger" ? "text-rose-700" : "text-ink"
        }`}
      >
        {value}
      </p>
    </article>
  );
}

function StudentCard({
  student,
  onToggleStatus
}: {
  student: Student;
  onToggleStatus: (studentId: number) => void;
}) {
  const isDue = student.status === "due";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-panel">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-ink">{student.name}</h3>
          <p className="mt-1 text-sm text-slate-600">{student.group}</p>
        </div>
        <span
          className={`inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
            isDue
              ? "bg-rose-100 text-rose-700 ring-1 ring-rose-200"
              : "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200"
          }`}
        >
          {statusCopy(student.status)}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-slate-50 p-3">
          <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Teléfono</dt>
          <dd className="mt-1 font-medium text-ink">{student.phone}</dd>
        </div>
        <div className="rounded-xl bg-slate-50 p-3">
          <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">Cuota</dt>
          <dd className={`mt-1 font-semibold ${isDue ? "text-rose-700" : "text-ink"}`}>
            {currencyFormatter.format(student.fee)}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-col gap-3">
        <a
          href={buildWhatsAppLink(student)}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex min-h-12 items-center justify-center rounded-2xl px-4 text-sm font-semibold text-white transition ${
            isDue ? "bg-rose-600 hover:bg-rose-700" : "bg-ink hover:bg-slate-800"
          }`}
        >
          Cobrar por WhatsApp
        </a>
        <button
          type="button"
          onClick={() => onToggleStatus(student.id)}
          className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
        >
          {toggleLabel(student.status)}
        </button>
      </div>
    </article>
  );
}

export function PaymentDashboard() {
  const [students, setStudents] = useState(initialStudents);
  const [filter, setFilter] = useState<FilterStatus>("all");

  const filteredStudents = useMemo(() => {
    if (filter === "all") {
      return students;
    }

    return students.filter((student) => student.status === filter);
  }, [students, filter]);

  const summary = useMemo(() => {
    const paid = students.filter((student) => student.status === "paid").length;
    const due = students.length - paid;

    return {
      total: students.length,
      paid,
      due
    };
  }, [students]);

  const toggleStatus = (studentId: number) => {
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.id === studentId
          ? {
              ...student,
              status: student.status === "paid" ? "due" : "paid"
            }
          : student
      )
    );
  };

  const dueStudents = students.filter((student) => student.status === "due");

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#f1f5f9_100%)] px-4 py-4 sm:px-5 sm:py-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 sm:gap-5">
        <section className="overflow-hidden rounded-[28px] bg-[#10233E] px-5 py-6 text-white shadow-panel sm:px-6 sm:py-7">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-100/80">
              Gestión de cuotas
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Controlá cuotas y cobrá más rápido
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-200 sm:text-base">
              Visualizá quién pagó, quién debe y enviá recordatorios al instante.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
          <SummaryCard title="Total alumnos" value={summary.total} />
          <SummaryCard title="Al día" value={summary.paid} />
          <SummaryCard title="Con deuda" value={summary.due} highlight="danger" />
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-panel sm:p-5">
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-sm font-semibold text-ink">Filtrar alumnos</p>
              <p className="mt-1 text-sm text-slate-500">
                Encontrá rápido quién está al día y quién necesita seguimiento.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {filterOptions.map((option) => {
                const isActive = filter === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFilter(option.value)}
                    className={`min-h-11 rounded-2xl px-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-ink text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {summary.due > 0 && (
          <section className="rounded-2xl border border-rose-200 bg-rose-50 p-4 shadow-panel sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-rose-800">
                  Tenés {summary.due} alumno{summary.due === 1 ? "" : "s"} con cuota pendiente
                </p>
                <p className="mt-1 text-sm text-rose-700">
                  Priorizá el reclamo hoy para acelerar el cobro.
                </p>
              </div>
              {dueStudents[0] ? (
                <a
                  href={buildWhatsAppLink(dueStudents[0])}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-rose-600 px-4 text-sm font-semibold text-white transition hover:bg-rose-700"
                >
                  Cobrar al próximo deudor
                </a>
              ) : null}
            </div>
          </section>
        )}

        <section className="flex flex-col gap-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-ink">Alumnos</h2>
              <p className="mt-1 text-sm text-slate-500">
                {filteredStudents.length} alumno{filteredStudents.length === 1 ? "" : "s"} visibles
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 md:hidden">
            {filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onToggleStatus={toggleStatus}
              />
            ))}
          </div>

          <div className="hidden overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-panel md:block">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-medium">Nombre</th>
                    <th className="px-6 py-4 font-medium">Grupo</th>
                    <th className="px-6 py-4 font-medium">Teléfono</th>
                    <th className="px-6 py-4 font-medium">Cuota</th>
                    <th className="px-6 py-4 font-medium">Estado</th>
                    <th className="px-6 py-4 font-medium">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((student) => {
                    const isDue = student.status === "due";

                    return (
                      <tr key={student.id} className="align-middle">
                        <td className="px-6 py-4 font-medium text-ink">{student.name}</td>
                        <td className="px-6 py-4 text-slate-600">{student.group}</td>
                        <td className="px-6 py-4 text-slate-600">{student.phone}</td>
                        <td className={`px-6 py-4 ${isDue ? "font-semibold text-rose-700" : "text-slate-600"}`}>
                          {currencyFormatter.format(student.fee)}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            type="button"
                            onClick={() => toggleStatus(student.id)}
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                              isDue
                                ? "bg-rose-100 text-rose-700 hover:bg-rose-200"
                                : "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                            }`}
                          >
                            {statusCopy(student.status)}
                          </button>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <a
                              href={buildWhatsAppLink(student)}
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex rounded-2xl px-4 py-2 text-sm font-semibold text-white transition ${
                                isDue ? "bg-rose-600 hover:bg-rose-700" : "bg-ink hover:bg-slate-800"
                              }`}
                            >
                              Cobrar por WhatsApp
                            </a>
                            <button
                              type="button"
                              onClick={() => toggleStatus(student.id)}
                              className="inline-flex rounded-2xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                              {toggleLabel(student.status)}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
