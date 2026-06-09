'use client';
import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import ModeloPDFDinamico from "./modelopdfdinamico";




const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);




export default function Formulario() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cargo, setCargo] = useState("");
  const [habilidades, setHabilidades] = useState("");

const dados = {
  nome,
  email,
  cargo,
  habilidades,
};






  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <form className="bg-gray-300 p-6 m-2 rounded-2xl shadow-md grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-800">
        {/* Título */}
        <div className="md:col-span-2">
          <h2 className="text-xl font-semibold">Dados do currículo</h2>
        </div>

        {/* Nome */}
        <div className="flex flex-col gap-1">
          <label htmlFor="nome" className="text-sm font-medium">
            Nome completo
          </label>
          <input
            id="nome"
            name="nome"
            type="text"
            placeholder="Ex: João da Silva"
            className="border border-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Ex: joao@example.com"
            className="border border-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Cargo */}
        <div className="flex flex-col gap-1">
          <label htmlFor="cargo" className="text-sm font-medium">
            Cargo
          </label>
          <input
            id="cargo"
            name="cargo"
            type="text"
            placeholder="Ex: Desenvolvedor Frontend"
            className="border border-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            required
            value={cargo}
            onChange={(e) => setCargo(e.target.value)}
          />
        </div>

        {/* Habilidades */}
        <div className="flex flex-col gap-1">
          <label htmlFor="habilidades" className="text-sm font-medium">
            Habilidades
          </label>
          <input
            id="habilidades"
            name="habilidades"
            type="text"
            placeholder="Ex: JavaScript, React, Node.js"
            className="border border-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
            required
            value={habilidades}            onChange={(e) => setHabilidades(e.target.value)}
          />
        </div>

        <div className="md:col-span-2 flex flex-row gap-4 justify-center items-center">
          <h1 className="text-2xl font-bold">Escolha o modelo de PDF:</h1>
          <div className="flex gap-2 rounded-full bg-black justify-center items-center">
            <button className="px-6 py-2 text-white font-semibold rounded-full hover:bg-gray-700 transition-colors">
              Modelo 1 PDF
            </button>
          </div>

          <div className="flex gap-2 rounded-full bg-black justify-center items-center">
            <button className="px-6 py-2 text-white font-semibold rounded-full hover:bg-gray-700 transition-colors">
              Modelo 2 PDF
            </button>
          </div>

          <div className="flex gap-2 rounded-full bg-black justify-center items-center">
            <button className="px-6 py-2 text-white font-semibold rounded-full hover:bg-gray-700 transition-colors">
              Modelo 3 PDF
            </button>
          </div>

          <div className="flex gap-2 rounded-full bg-black justify-center items-center">
            <button className="px-6 py-2 text-white font-semibold rounded-full hover:bg-gray-700 transition-colors">
              Modelo 4 avaliacao PDF
            </button>
          </div>
 <PDFDownloadLink document={<ModeloPDFDinamico dados={dados} />} fileName="curriculo.pdf"
        className="bg-red-600 text-white py-2 px-4 rounded-md text-center hover:bg-red-700 transition-colors">
          Baixar Currículo
        </PDFDownloadLink>
      <Link href="/" className="bg-gray-700 text-white py-2 px-4 rounded-md text-center hover:bg-gray-800 transition-colors">
        Voltar
      </Link>
        </div>
      </form>
    </div>
  );
}
