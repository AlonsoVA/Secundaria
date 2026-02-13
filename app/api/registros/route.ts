import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

const REQUIRED_FIELDS = {
  estudiante: ["nombre", "apellidos", "nacimiento", "grado", "grupo", "tutor", "correo", "telefono"],
  docente: ["nombre", "correo", "telefono", "especialidad"],
};

type RegistroTipo = "estudiante" | "docente";

export async function POST(request: Request) {
  const { tipo, payload } = await request.json();

  if (!tipo || !payload || typeof tipo !== "string") {
    return NextResponse.json({ error: "Tipo y payload son obligatorios" }, { status: 400 });
  }

  if (!["estudiante", "docente"].includes(tipo)) {
    return NextResponse.json({ error: "Tipo no soportado" }, { status: 400 });
  }

  const required = REQUIRED_FIELDS[tipo as RegistroTipo];
  const missing = required.filter((field) => !payload[field]);

  if (missing.length) {
    return NextResponse.json({ error: `Faltan campos: ${missing.join(", ")}` }, { status: 400 });
  }

  try {
    const client = await clientPromise;
    const db = client.db();

    await db.collection("registros").insertOne({
      tipo,
      payload,
      receivedAt: new Date(),
    });

    return NextResponse.json({ message: "Registro guardado correctamente" }, { status: 201 });
  } catch (error) {
    console.error("Error al guardar registro:", error);
    return NextResponse.json({ error: "No se pudo guardar el registro" }, { status: 500 });
  }
}