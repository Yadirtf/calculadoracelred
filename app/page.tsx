"use client";

import React, { useState, useEffect } from "react";

// Formatter and Parser Helpers
const formatCOP = (val: number | string): string => {
  const num = typeof val === "number" ? val : parseFloat(val.toString().replace(/\D/g, ""));
  if (isNaN(num)) return "";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num);
};

const parseCOP = (val: string): number => {
  const cleaned = val.replace(/[^0-9]/g, "");
  return cleaned ? parseInt(cleaned, 10) : 0;
};

const formatConstant = (val: string): string => {
  return val.replace(/[^0-9,.]/g, "").replace(",", ".");
};

export default function CalculatorPage() {
  // Input states initialized with the exact example from the image
  const [valPlataforma, setValPlataforma] = useState("$ 6.450.000");
  const [cupoATomar, setCupoATomar] = useState("$ 3.000.000");
  const [valDeContado, setValDeContado] = useState("$ 5.350.000");
  const [constante, setConstante] = useState("1.3");

  // Output states
  const [paso1, setPaso1] = useState(0);
  const [paso2, setPaso2] = useState(0);
  const [paso3, setPaso3] = useState(0);
  const [paso4, setPaso4] = useState(0);
  const [ganancia, setGanancia] = useState(0);

  // Copy state feedback
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Perform operations automatically in real-time
  useEffect(() => {
    const numPlataforma = parseCOP(valPlataforma);
    const numCupo = parseCOP(cupoATomar);
    const numContado = parseCOP(valDeContado);
    const numConstante = parseFloat(constante.replace(",", ".")) || 1.3;

    // 1. Mostrar al cliente precio de ADDI o SISTECREDITO
    const r1 = numPlataforma;

    // 2. Se resta lo que vale el celular con el total de cupo a tomar
    const r2 = numPlataforma - numCupo;

    // 3. El cupo a tomar lo dividimos entre la constante (1.3)
    // Usamos FLOOR (siempre hacia abajo) para que r3 × constante NUNCA supere el cupo.
    // Luego intentamos sumar +50: si candidato × constante ≤ cupo, lo usamos;
    // si no, conservamos la centena base. Math.round elimina errores de punto flotante.
    const r3Base = Math.floor(numCupo / numConstante / 100) * 100;
    const r3Candidato = r3Base + 50;
    const r3 = Math.round(r3Candidato * numConstante) <= numCupo ? r3Candidato : r3Base;

    // 4. Restamos el valor de contado con el valor anterior (r3)
    const r4 = numContado - r3;

    // 5. Ganancia asesor: resta del paso 2 con el paso 4
    const netProfit = r2 - r4;

    setPaso1(r1);
    setPaso2(r2);
    setPaso3(r3);
    setPaso4(r4);
    setGanancia(netProfit);
  }, [valPlataforma, cupoATomar, valDeContado, constante]);

  // Input change handlers
  const handleCOPChange = (val: string, setter: (v: string) => void) => {
    const parsed = parseCOP(val);
    if (parsed === 0) {
      setter("");
    } else {
      setter(formatCOP(parsed));
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const formatRawNumber = (num: number) => {
    return new Intl.NumberFormat("es-CO", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <main className="flex-1 py-10 px-4 md:px-8 max-w-7xl mx-auto w-full flex flex-col gap-8 animate-fade-in-up">
      {/* HEADER SECTION */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-[#6c63ff] to-[#a855f7] text-white shadow-lg">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              Calculadora Financiera Celred
            </h1>
          </div>
          <p className="text-slate-400 mt-1 text-sm md:text-base">
            Flujo de Operaciones Automatizado para Financiación ADDI y SISTECREDITO
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full text-xs font-semibold bg-[#6c63ff]/10 text-[#a855f7] border border-[#6c63ff]/20">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a855f7] animate-pulse"></span>
            Modo Automático
          </span>
        </div>
      </header>

      {/* CORE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* INPUTS COLUMN */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass-panel rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#6c63ff] to-[#a855f7]" />
            <h2 className="text-lg font-bold text-slate-100 mb-5 flex items-center gap-2">
              <svg className="w-5 h-5 text-[#a855f7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Datos de Entrada
            </h2>

            <div className="flex flex-col gap-5">
              {/* INPUT 1 */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 tracking-wider uppercase flex items-center justify-between">
                  <span>Valor en Plataforma</span>
                  <span className="text-[10px] text-[#6c63ff] normal-case bg-[#6c63ff]/10 px-2 py-0.5 rounded">Precio ADDI / Sistecredito</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg font-medium">$</span>
                  <input
                    type="text"
                    value={valPlataforma.replace("$", "").trim()}
                    onChange={(e) => handleCOPChange(e.target.value, setValPlataforma)}
                    placeholder="0"
                    className="w-full input-field rounded-xl py-3.5 pl-9 pr-4 text-xl font-semibold text-white tracking-wide"
                  />
                </div>
              </div>

              {/* INPUT 2 */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 tracking-wider uppercase flex items-center justify-between">
                  <span>Cupo a Tomar</span>
                  <span className="text-[10px] text-amber-500 normal-case bg-amber-500/10 px-2 py-0.5 rounded">Monto financiado</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg font-medium">$</span>
                  <input
                    type="text"
                    value={cupoATomar.replace("$", "").trim()}
                    onChange={(e) => handleCOPChange(e.target.value, setCupoATomar)}
                    placeholder="0"
                    className="w-full input-field rounded-xl py-3.5 pl-9 pr-4 text-xl font-semibold text-white tracking-wide"
                  />
                </div>
              </div>

              {/* INPUT 3 */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 tracking-wider uppercase flex items-center justify-between">
                  <span>Valor de Contado</span>
                  <span className="text-[10px] text-sky-400 normal-case bg-sky-400/10 px-2 py-0.5 rounded">Precio de celular cash</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-lg font-medium">$</span>
                  <input
                    type="text"
                    value={valDeContado.replace("$", "").trim()}
                    onChange={(e) => handleCOPChange(e.target.value, setValDeContado)}
                    placeholder="0"
                    className="w-full input-field rounded-xl py-3.5 pl-9 pr-4 text-xl font-semibold text-white tracking-wide"
                  />
                </div>
              </div>

              {/* INPUT 4 */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-400 tracking-wider uppercase flex items-center justify-between">
                  <span>Constante</span>
                  <span className="text-[10px] text-slate-400 normal-case bg-slate-800 px-2 py-0.5 rounded">Divisor del cupo</span>
                </label>
                <input
                  type="text"
                  value={constante}
                  onChange={(e) => setConstante(formatConstant(e.target.value))}
                  placeholder="1.3"
                  className="w-full input-field rounded-xl py-3.5 px-4 text-xl font-semibold text-white tracking-wide"
                />
              </div>
            </div>

            {/* Quick Reset */}
            <button
              onClick={() => {
                setValPlataforma("");
                setCupoATomar("");
                setValDeContado("");
                setConstante("1.3");
              }}
              className="mt-6 w-full py-2.5 px-4 rounded-xl border border-white/5 hover:border-white/10 bg-white/2 hover:bg-white/5 text-slate-400 hover:text-white transition-all text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Limpiar Campos
            </button>
          </div>

          {/* QUICK DOCUMENT INSTRUCTIONS CARD */}
          <div className="glass-panel rounded-2xl p-5 border-l-4 border-slate-500 shadow-md">
            <h3 className="text-sm font-bold text-slate-200 mb-2 flex items-center gap-1.5">
              <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              ¿Cómo interpretar estos datos?
            </h3>
            <ul className="text-xs text-slate-400 space-y-2 leading-relaxed list-disc list-inside">
              <li>El cliente paga con un cupo de financiamiento + un excedente en efectivo.</li>
              <li>El efectivo real recibido compensa la diferencia del costo del dispositivo.</li>
              <li>La constante <code className="text-[#a855f7] bg-white/5 px-1 py-0.5 rounded font-mono">1.3</code> descuenta el interés cobrado por la plataforma de crédito.</li>
            </ul>
          </div>
        </section>

        {/* RESULTS COLUMN */}
        <section className="lg:col-span-7 flex flex-col gap-6">
          {/* STEP-BY-STEP CALCULATION DETAILS */}
          <div className="glass-panel rounded-2xl p-6 shadow-xl relative">
            <h2 className="text-lg font-bold text-slate-100 mb-5 flex items-center gap-2">
              <svg className="w-5 h-5 text-[#a855f7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              Resultados del Flujo Financiero
            </h2>

            <div className="flex flex-col gap-4">
              {/* STEP 1 */}
              <div className="glass-panel-hover p-4 rounded-xl border border-white/5 bg-white/[0.01] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative group">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Paso 1</span>
                  <h3 className="text-sm font-semibold text-slate-200 mt-0.5">Precio ADDI / SISTECREDITO</h3>
                  <p className="text-xs text-slate-400 mt-1 font-mono">Fórmula: = Plataforma</p>
                  <div className="mt-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-[#6c63ff]/10 text-[#6c63ff] border border-[#6c63ff]/20">
                      📄 Factura del Cliente
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="text-xl font-bold text-white tracking-wide">
                    {formatCOP(paso1)}
                  </span>
                  <button
                    onClick={() => handleCopy(formatRawNumber(paso1), "paso1")}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer relative"
                    title="Copiar valor"
                  >
                    {copiedKey === "paso1" ? (
                      <span className="absolute bottom-full right-1/2 translate-x-1/2 mb-1 px-2 py-1 text-[10px] bg-emerald-500 text-white rounded shadow-md whitespace-nowrap animate-bounce">
                        ¡Copiado!
                      </span>
                    ) : null}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* STEP 2 */}
              <div className="glass-panel-hover p-4 rounded-xl border border-white/5 bg-white/[0.01] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative group">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Paso 2</span>
                  <h3 className="text-sm font-semibold text-slate-200 mt-0.5">Excedente en Efectivo del Cliente</h3>
                  <p className="text-xs text-slate-400 mt-1 font-mono">
                    Fórmula: {formatCOP(parseCOP(valPlataforma) || 0)} − {formatCOP(parseCOP(cupoATomar) || 0)}
                  </p>
                  <div className="mt-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-[#a855f7]/10 text-[#a855f7] border border-[#a855f7]/20">
                      📋 Factura Interna
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="text-xl font-bold text-white tracking-wide">
                    {formatCOP(paso2)}
                  </span>
                  <button
                    onClick={() => handleCopy(formatRawNumber(paso2), "paso2")}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer relative"
                    title="Copiar valor"
                  >
                    {copiedKey === "paso2" ? (
                      <span className="absolute bottom-full right-1/2 translate-x-1/2 mb-1 px-2 py-1 text-[10px] bg-emerald-500 text-white rounded shadow-md whitespace-nowrap animate-bounce">
                        ¡Copiado!
                      </span>
                    ) : null}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* STEP 3 */}
              <div className="glass-panel-hover p-4 rounded-xl border border-white/5 bg-white/[0.01] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative group">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Paso 3</span>
                  <h3 className="text-sm font-semibold text-slate-200 mt-0.5">Cupo sin Margen Financiero</h3>
                  <p className="text-xs text-slate-400 mt-1 font-mono">
                    Fórmula: {formatCOP(parseCOP(cupoATomar) || 0)} ÷ {constante || "1.3"}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-[#a855f7]/10 text-[#a855f7] border border-[#a855f7]/20">
                      📋 Factura Interna
                    </span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">
                      🧾 Recibo de Caja
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="text-xl font-bold text-white tracking-wide">
                    {formatCOP(paso3)}
                  </span>
                  <button
                    onClick={() => handleCopy(formatRawNumber(paso3), "paso3")}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer relative"
                    title="Copiar valor"
                  >
                    {copiedKey === "paso3" ? (
                      <span className="absolute bottom-full right-1/2 translate-x-1/2 mb-1 px-2 py-1 text-[10px] bg-emerald-500 text-white rounded shadow-md whitespace-nowrap animate-bounce">
                        ¡Copiado!
                      </span>
                    ) : null}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* STEP 4 */}
              <div className="glass-panel-hover p-4 rounded-xl border border-white/5 bg-white/[0.01] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative group">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Paso 4</span>
                  <h3 className="text-sm font-semibold text-slate-200 mt-0.5">Efectivo Equivalente de Contado</h3>
                  <p className="text-xs text-slate-400 mt-1 font-mono">
                    Fórmula: {formatCOP(parseCOP(valDeContado) || 0)} − {formatCOP(paso3)}
                  </p>
                  <div className="mt-2">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-slate-700/35 text-slate-400 border border-slate-700/50">
                      ⚙️ Valor de Control Interno
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 self-end sm:self-center">
                  <span className="text-xl font-bold text-white tracking-wide">
                    {formatCOP(paso4)}
                  </span>
                  <button
                    onClick={() => handleCopy(formatRawNumber(paso4), "paso4")}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all cursor-pointer relative"
                    title="Copiar valor"
                  >
                    {copiedKey === "paso4" ? (
                      <span className="absolute bottom-full right-1/2 translate-x-1/2 mb-1 px-2 py-1 text-[10px] bg-emerald-500 text-white rounded shadow-md whitespace-nowrap animate-bounce">
                        ¡Copiado!
                      </span>
                    ) : null}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* OUTSTANDING PROFIT CARD */}
          <div
            className={`rounded-2xl p-6 shadow-2xl relative overflow-hidden transition-all duration-300 ${
              ganancia >= 0
                ? "bg-gradient-to-br from-[#0e251d] to-[#102b21] border border-emerald-500/20 shadow-emerald-950/20"
                : "bg-gradient-to-br from-[#2a1313] to-[#341818] border border-red-500/20 shadow-red-950/20"
            }`}
            style={
              {
                "--glow-color": ganancia >= 0 ? "rgba(16, 185, 129, 0.2)" : "rgba(239, 68, 68, 0.2)",
              } as React.CSSProperties
            }
          >
            <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full opacity-10 bg-white" />
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                  Resultado de Comisión
                </span>
                <h3 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
                  💰 Ganancia Neta Asesor
                </h3>
                <p className="text-xs text-slate-400 mt-1 font-mono">
                  Fórmula: {formatCOP(paso2)} (Paso 2) − {formatCOP(paso4)} (Paso 4)
                </p>
              </div>

              <div className="flex items-center gap-3 bg-black/30 py-3.5 px-6 rounded-xl border border-white/5 w-full sm:w-auto justify-between sm:justify-start">
                <span
                  className={`text-3xl font-black tracking-tight ${
                    ganancia >= 0 ? "text-[#10b981]" : "text-red-500"
                  }`}
                >
                  {formatCOP(ganancia)}
                </span>
                <button
                  onClick={() => handleCopy(formatRawNumber(ganancia), "ganancia")}
                  className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer relative"
                  title="Copiar ganancia"
                >
                  {copiedKey === "ganancia" ? (
                    <span className="absolute bottom-full right-1/2 translate-x-1/2 mb-1 px-2 py-1 text-[10px] bg-emerald-500 text-white rounded shadow-md whitespace-nowrap animate-bounce">
                      ¡Copiado!
                    </span>
                  ) : null}
                  <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* DOCUMENT SUMMARY SECTION */}
      <section className="glass-panel rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/10" />
        <h2 className="text-lg font-bold text-slate-100 mb-6 flex items-center gap-2">
          <svg className="w-5 h-5 text-[#a855f7]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
          </svg>
          Resumen para Emisión de Documentos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* DOC 1 */}
          <div className="glass-panel-hover p-5 rounded-xl border border-white/5 bg-white/[0.01] transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#6c63ff]" />
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Factura del Cliente</h3>
              </div>
              <p className="text-xs text-slate-400 mt-2 min-h-[3rem]">
                Valor exacto que debe aparecer reflejado como precio total de venta en la factura entregada al comprador.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400">Total Facturado</span>
              <span className="text-lg font-bold text-[#6c63ff] font-mono">{formatCOP(paso1)}</span>
            </div>
          </div>

          {/* DOC 2 */}
          <div className="glass-panel-hover p-5 rounded-xl border border-white/5 bg-white/[0.01] transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#a855f7]" />
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Factura Interna</h3>
              </div>
              <p className="text-xs text-slate-400 mt-2 min-h-[3rem]">
                Registro contable de control interno donde se desglosa el excedente recibido en efectivo y el cupo real neto.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Excedente Efectivo</span>
                <span className="font-semibold text-white font-mono">{formatCOP(paso2)}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Cupo sin Margen</span>
                <span className="font-semibold text-white font-mono">{formatCOP(paso3)}</span>
              </div>
            </div>
          </div>

          {/* DOC 3 */}
          <div className="glass-panel-hover p-5 rounded-xl border border-white/5 bg-white/[0.01] transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500" />
                <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Recibo de Caja</h3>
              </div>
              <p className="text-xs text-slate-400 mt-2 min-h-[3rem]">
                Soporte de ingreso de caja que representa el dinero del cupo financiado una vez descontado el recargo constante.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400">Valor Efectivo</span>
              <span className="text-lg font-bold text-amber-500 font-mono">{formatCOP(paso3)}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
