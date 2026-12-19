import { useEffect, useMemo, useState } from "react";
import { Analytics } from '@vercel/analytics/react';

const STORAGE_KEY = "registro-numeros-v1";

function getToday() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

function loadEntries() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function formatDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatMonth(value) {
  const [year, month] = value.split("-").map(Number);
  const label = new Date(year, month - 1, 1).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function App() {
  const [entries, setEntries] = useState(loadEntries);
  const [date, setDate] = useState(getToday);
  const [number, setNumber] = useState("");
  const [time, setTime] = useState(
    new Date().toTimeString().slice(0, 5)
  );

  const [observation, setObservation] = useState("");
  const [expanded, setExpanded] = useState({});
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  const groupedEntries = useMemo(() => {
    const sorted = [...entries].sort(
      (a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt
    );

    return sorted.reduce((groups, entry) => {
      const key = entry.date.slice(0, 7);
      (groups[key] ||= []).push(entry);
      return groups;
    }, {});
  }, [entries]);

  function handleSubmit(event) {
    event.preventDefault();

    if (number.trim() === "" || !Number.isSafeInteger(Number(number))) {
      setFeedback("Digite um número inteiro válido.");
      return;
    }

    if (!date) {
      setFeedback("Selecione uma data.");
      return;
    }

    const newEntry = {
      id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
      number: Number(number),
      date,
      time,
      observation: observation.trim(),
      createdAt: Date.now(),
    };

    setEntries((current) => [...current, newEntry]);
    setNumber("");
    setObservation("");
    setFeedback("Registro salvo com sucesso.");
    window.setTimeout(() => setFeedback(""), 2500);
  }

  function deleteEntry(id) {
    if (window.confirm("Deseja realmente excluir este registro?")) {
      setEntries((current) => current.filter((entry) => entry.id !== id));
    }
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-4 sm:px-6 bg-orange-300">
      {/* <header className="flex h-[72px] items-center justify-between border-b border-slate-200">
        <a
          href="#inicio"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-800"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-blue-700 text-white">
            R
          </span>
        </a>
      </header> */}

      <section id="inicio" className="py-2 sm:py-2">
        
        <h1 className="w-full text-center my-2 font-[manrope] uppercase text-3xl font-extrabold text-blue-900 sm:text-4xl">
          Register
        </h1>
        <p className="my-2 text-center text-sm xs:text-xs text-zinc-700">
          Adicione seus números e acompanhe seu histórico ao longo do tempo.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(30,62,82,0.045)] sm:p-7">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-blue-700">
              NOVO REGISTRO
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6">
          <label
            htmlFor="record-time"
            className="mb-2 mt-5 block text-xs font-bold text-slate-600"
          >
            Horário do registro
          </label>

          <input
            id="record-time"
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            required
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />

          <label htmlFor="record-number" className="mb-2 mt-5 block text-xs font-bold text-slate-600">
            Número inteiro
          </label>
          <input
            id="record-number"
            type="number"
            step="1"
            inputMode="numeric"
            placeholder="Ex.: 125"
            value={number}
            onChange={(event) => setNumber(event.target.value)}
            required
            className="h-14 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 font-[Manrope] text-xl font-bold text-slate-800 outline-none transition placeholder:font-medium placeholder:text-slate-300 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />

          <label htmlFor="record-observation" className="mb-2 mt-5 block text-xs font-bold text-slate-600">
            Observação <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <textarea
            id="record-observation"
            rows="3"
            placeholder="Adicione algum detalhe sobre este registro..."
            value={observation}
            onChange={(event) => setObservation(event.target.value)}
            className="w-full resize-y rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-xs leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
          />

          <div className="mt-4 flex items-end justify-between gap-3">
            <p role="status" className="min-h-4 text-[11px] text-emerald-700">
              {feedback}
            </p>
            <button
              type="submit"
              className="inline-flex min-h-11 shrink-0 items-center gap-3 rounded-lg bg-blue-700 px-4 text-xs font-bold text-white shadow-md shadow-blue-700/15 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Salvar registro <span className="text-base">→</span>
            </button>
          </div>
        </form>
      </section>

      <section className="pb-10 pt-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="mt-1 font-[Manrope] text-2xl font-bold tracking-tight text-blue-800">
              Registros anteriores
            </h2>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1.5 text-[10px] font-bold text-blue-700">
            {entries.length} {entries.length === 1 ? "registro" : "registros"}
          </span>
        </div>

        {entries.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white/60 px-5 py-9 text-center">
            <span className="text-3xl text-blue-500">⌁</span>
            <h3 className="mt-2 text-sm font-bold text-slate-800">
              Nenhum registro por aqui
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Quando você salvar seu primeiro número, ele aparecerá nesta seção.
            </p>
          </div>
        ) : (
          Object.entries(groupedEntries).map(([month, monthEntries]) => (
            <div key={month} className="mb-7">
              <div className="mb-3 flex items-center gap-3">
                <h3 className="font-[Manrope] text-sm  font-bold text-slate-800">
                  {formatMonth(`${month}-01`)}
                </h3>
                <span className="text-[12px] text-slate-600">
                  {monthEntries.length}{" "}
                  {monthEntries.length === 1 ? "registro" : "registros"}
                </span>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                {monthEntries.map((entry) => (
                  <article
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-3 py-3 last:border-b-0 sm:px-4"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-10 shrink-0 flex-col items-center justify-center rounded-lg bg-blue-50">
                        <span className="font-[Manrope] text-base font-extrabold leading-none text-blue-700">
                          {entry.date.slice(8, 10)}
                        </span>
                        <span className="mt-1 text-[9px] uppercase text-blue-500">
                          {new Date(
                            Number(entry.date.slice(0, 4)),
                            Number(entry.date.slice(5, 7)) - 1,
                            1
                          )
                            .toLocaleDateString("pt-BR", { month: "short" })
                            .replace(".", "")}
                        </span>
                      </div>
                      <div className="min-w-0 flex items-center justify-center gap-2 text-md border">
                        <strong className="font-[Manrope] text-base font-bold text-slate-800">
                          {entry.number.toLocaleString("pt-BR")}
                        </strong>
                        <div className="flex flex-wrap items-center gap-2 font-medium text-slate-800">
                          <span> - </span>
                          <span>{entry.time || entry.period || "--:--"}</span>
                        </div>
                      </div>
                    </div>

                    <div className="ml-auto flex items-center gap-2">
                      {entry.observation && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpanded((current) => ({
                              ...current,
                              [entry.id]: !current[entry.id],
                            }))
                          }
                          aria-expanded={!!expanded[entry.id]}
                          className="flex items-center gap-1.5 rounded-md bg-slate-50 px-2 py-1.5 text-[10px] font-semibold text-blue-700 transition hover:bg-blue-50"
                        >
                          {expanded[entry.id] ? "Recolher" : "Observação"}
                          <span
                            className={`inline-block text-sm transition-transform ${
                              expanded[entry.id] ? "rotate-180" : ""
                            }`}
                          >
                            ⌄
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deleteEntry(entry.id)}
                        aria-label={`Excluir registro ${entry.number}`}
                        title="Excluir registro"
                        className="grid h-7 w-7 place-items-center rounded-md text-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        ×
                      </button>
                    </div>

                    {entry.observation && expanded[entry.id] && (
                      <div className="ml-[52px] w-full whitespace-pre-wrap rounded-r-md border-l-2 border-blue-300 bg-slate-50 px-3 py-2.5 text-xs leading-5 text-slate-600">
                        {entry.observation}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          ))
        )}
      </section>

      <footer className="flex flex-col gap-2 border-t border-slate-900 py-6 text-sm sm:text-[10px]  text-slate-900 sm:flex-row sm:justify-between">
        <span>Seus dados ficam salvos somente neste dispositivo.</span>
        <span>Feito para manter tudo em ordem.</span>
      </footer>
      <Analytics />
    </main>
  );
}

export default App;
