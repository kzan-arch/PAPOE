 
import Botao1 from "../componentes/Botao1";
import Botao2 from "../componentes/Botao2";
import Botao3 from "../componentes/Botao3";
import Botao4 from "../componentes/Botao4";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-gray-100">
      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-6xl font-bold text-black">
         PDF
        </h1>

        <div className="flex flex-wrap items-center justify-around max-w-4xl mt-6 sm:w-full">
          <div className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-red-400 focus:text-red-600 color-black bg-red-300">
            <Botao1 />
          </div>

          <div className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-red-400 focus:text-red-600 color-black bg-red-300">
            <Botao2 />
          </div>

          <div className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-red-400 focus:text-red-600 color-black bg-red-300">
            <Botao3 />
          </div>

          <div className="p-6 mt-6 text-left border w-96 rounded-xl hover:text-red-400 focus:text-red-600 color-black bg-red-300">
            <Botao4 />
          </div>
        </div>
      </main>
    </div>
  );
}

 
 