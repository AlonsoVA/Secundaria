"use client";

import { FormEvent, useState } from "react";

/* ================= TYPES ================= */

type Tab = "estudiante" | "docente" | "privacidad";

type Estudiante = {
  nombre: string;
  apellidos: string;
  nacimiento: string;
  grado: string;
  grupo: string;
  tutor: string;
  correo: string;
  telefono: string;
  privacidadAceptada: boolean;
};

type Docente = {
  nombre: string;
  correo: string;
  telefono: string;
  especialidad: string;
  privacidadAceptada: boolean;
};

const ESTUDIANTE_INITIAL: Estudiante = {
  nombre: "",
  apellidos: "",
  nacimiento: "",
  grado: "",
  grupo: "",
  tutor: "",
  correo: "",
  telefono: "",
  privacidadAceptada: false,
};

const DOCENTE_INITIAL: Docente = {
  nombre: "",
  correo: "",
  telefono: "",
  especialidad: "",
  privacidadAceptada: false,
};

type SubmissionState = {
  type: "success" | "error";
  message: string;
};

function PrivacyNotice({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="privacy-card">
      <div className="privacy-card-content">
        <p className="privacy-title">Aviso de privacidad institucional</p>
        <p className="privacy-copy">
          La información recabada será utilizada exclusivamente con fines académicos y administrativos, y se
          protege bajo protocolos de confidencialidad.
        </p>
        <ul className="privacy-list">
          <li>Acceso restringido al personal autorizado.</li>
          <li>Datos compartidos sólo con consentimiento o marco legal.</li>
          <li>Derechos ARCO habilitados vía dirección escolar.</li>
        </ul>
      </div>
      <div className="privacy-card-check">
        <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
        <div>
          <p className="privacy-confirm-header">Confirmación requerida</p>
          <p className="privacy-confirm-copy">
            Confirmo que he leído el aviso de privacidad y autorizo el tratamiento de los datos conforme a los
            términos descritos.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ================= COMPONENT ================= */

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("estudiante");

  return (
    <main className="min-h-screen bg-slate-50">

      {/* HEADER */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-serif text-slate-800">
            Educación Secundaria
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Sistema Integral de Gestión Escolar
          </p>
        </div>
      </header>

      {/* NAV TABS */}
      <div className="max-w-6xl mx-auto px-6 mt-8">
        <div className="flex gap-4 border-b">
          <TabButton
            active={activeTab === "estudiante"}
            onClick={() => setActiveTab("estudiante")}
          >
            Registro de Estudiante
          </TabButton>

          <TabButton
            active={activeTab === "docente"}
            onClick={() => setActiveTab("docente")}
          >
            Registro de Docente
          </TabButton>

          <TabButton
            active={activeTab === "privacidad"}
            onClick={() => setActiveTab("privacidad")}
          >
            Aviso de Privacidad
          </TabButton>
        </div>
      </div>

      {/* CONTENT */}
      <section className="max-w-6xl mx-auto px-6 py-10 grid lg:grid-cols-3 gap-10">

        {/* MAIN PANEL */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          {activeTab === "estudiante" && <RegistroEstudiante />}
          {activeTab === "docente" && <RegistroDocente />}
          {activeTab === "privacidad" && <AvisoPrivacidad />}
        </div>

        {/* SIDE PANEL */}
        <aside className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">
            Seguridad Institucional
          </h3>

          <ul className="space-y-4 text-sm text-slate-600">
            <li>✔ Control de acceso por roles</li>
            <li>✔ Encriptación de datos</li>
            <li>✔ Respaldo automático</li>
            <li>✔ Monitoreo continuo</li>
          </ul>
        </aside>

      </section>
    </main>
  );
}

/* ================= TABS ================= */

function TabButton({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`pb-3 px-2 text-sm font-medium transition
        ${
          active
            ? "border-b-2 border-slate-800 text-slate-800"
            : "text-slate-500 hover:text-slate-700"
        }`}
    >
      {children}
    </button>
  );
}

/* ================= REGISTRO ESTUDIANTE ================= */

function RegistroEstudiante() {
  const [form, setForm] = useState<Estudiante>(ESTUDIANTE_INITIAL);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionState | null>(null);

function update<K extends keyof Estudiante>(key: K, value: Estudiante[K]) {
  setForm((prev) => ({ ...prev, [key]: value }));
    if (feedback) setFeedback(null);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.privacidadAceptada) {
      setFeedback({
        type: "error",
        message: "Debes aceptar el aviso de privacidad para continuar.",
      });
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const response = await fetch("/api/registros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipo: "estudiante", payload: form }),
      });
      const body = await response.json();
      if (!response.ok) {
        throw new Error(body.error ?? "Ocurrió un error al registrar");
      }
      setFeedback({ type: "success", message: body.message });
      setForm({ ...ESTUDIANTE_INITIAL });
    } catch (error) {
      setFeedback({
        type: "error",
        message: error instanceof Error ? error.message : "Error desconocido",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <h2 className="text-xl font-semibold text-slate-800 mb-6">
        Registro de Estudiante
      </h2>

      <form onSubmit={onSubmit} className="grid md:grid-cols-2 gap-6">
        <Input label="Nombre(s)" value={form.nombre} onChange={(v) => update("nombre", v)} />
        <Input label="Apellidos" value={form.apellidos} onChange={(v) => update("apellidos", v)} />
        <Input type="date" label="Fecha de nacimiento" value={form.nacimiento} onChange={(v) => update("nacimiento", v)} />
        <Input label="Grado" value={form.grado} onChange={(v) => update("grado", v)} />
        <Input label="Grupo" value={form.grupo} onChange={(v) => update("grupo", v)} />
        <Input label="Nombre del tutor" value={form.tutor} onChange={(v) => update("tutor", v)} />
        <Input type="email" label="Correo del tutor" value={form.correo} onChange={(v) => update("correo", v)} />
        <Input label="Teléfono del tutor" value={form.telefono} onChange={(v) => update("telefono", v)} />

        <div className="md:col-span-2">
          <button
            className="bg-slate-800 text-white px-6 py-2 rounded-lg hover:bg-slate-700 transition disabled:opacity-60"
            type="submit"
            disabled={saving}
          >
            {saving ? "Guardando..." : "Guardar registro"}
          </button>
          {feedback && (
            <p
              className={`mt-3 text-sm ${
                feedback.type === "success" ? "text-emerald-700" : "text-rose-600"
              }`}
            >
              {feedback.message}
            </p>
          )}
        </div>
        <PrivacyNotice
          checked={form.privacidadAceptada}
          onChange={(value) => update("privacidadAceptada", value)}
        />
      </form>
    </>
  );
}

/* ================= REGISTRO DOCENTE ================= */

function RegistroDocente() {
  const [form, setForm] = useState<Docente>(DOCENTE_INITIAL);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionState | null>(null);

function update<K extends keyof Docente>(key: K, value: Docente[K]) {
  setForm((prev) => ({ ...prev, [key]: value }));
    if (feedback) setFeedback(null);
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.privacidadAceptada) {
      setFeedback({
        type: "error",
        message: "Necesitas autorizar el aviso de privacidad antes de continuar.",
      });
      return;
    }
    setSaving(true);
    setFeedback(null);
    try {
      const response = await fetch("/api/registros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipo: "docente", payload: form }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error ?? "No se pudo registrar");
      setFeedback({ type: "success", message: body.message });
      setForm({ ...DOCENTE_INITIAL });
    } catch (error) {
      setFeedback({
        type: "error",
        message: error instanceof Error ? error.message : "Error desconocido",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <h2 className="text-xl font-semibold text-slate-800 mb-6">
        Registro de Docente
      </h2>

      <form onSubmit={onSubmit} className="grid gap-6">
        <Input label="Nombre completo" value={form.nombre} onChange={(v) => update("nombre", v)} />
        <Input type="email" label="Correo institucional" value={form.correo} onChange={(v) => update("correo", v)} />
        <Input label="Teléfono" value={form.telefono} onChange={(v) => update("telefono", v)} />
        <Input label="Especialidad o materia" value={form.especialidad} onChange={(v) => update("especialidad", v)} />

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="bg-emerald-700 text-white px-6 py-2 rounded-lg hover:bg-emerald-600 transition disabled:opacity-60"
            disabled={saving}
          >
            {saving ? "Guardando..." : "Registrar docente"}
          </button>
          {feedback && (
            <p
              className={`text-sm ${
                feedback.type === "success" ? "text-emerald-700" : "text-rose-600"
              }`}
            >
              {feedback.message}
            </p>
          )}
        </div>
        <PrivacyNotice
          checked={form.privacidadAceptada}
          onChange={(value) => update("privacidadAceptada", value)}
        />
      </form>
    </>
  );
}

/* ================= AVISO PRIVACIDAD ================= */

function AvisoPrivacidad() {
  return (
    <>
      <h2 className="text-xl font-semibold text-slate-800 mb-6">
        Aviso de Privacidad Institucional
      </h2>

      <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
        <p>
          La institución recopila datos personales exclusivamente para fines académicos,
          administrativos y de comunicación oficial.
        </p>

        <p>
          La información es resguardada bajo medidas de seguridad técnicas y organizativas,
          garantizando confidencialidad y acceso restringido al personal autorizado.
        </p>

        <p>
          No se comparten datos con terceros sin consentimiento expreso o fundamento legal aplicable.
        </p>
        
        <p>
          El titular podrá ejercer sus derechos de acceso, rectificación o cancelación
          mediante solicitud formal ante la dirección administrativa.
        </p>
      </div>
    </>
  );
}

/* ================= INPUT ================= */

function Input({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-sm text-slate-600">
      {label}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-200"
      />
    </label>
  );
}
