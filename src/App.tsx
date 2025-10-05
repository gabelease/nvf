import CircleCanvas from "./components/CircleCanvas";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 flex items-center justify-center p-8">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4">
            Canvas Circle Demo
          </h1>
          <p className="text-gray-300 text-lg">
            A simple React + TypeScript + Vite project with Tailwind CSS
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
          <div className="flex justify-center">
            <CircleCanvas
              width={400}
              height={400}
              circleRadius={100}
              circleColor="#60a5fa"
            />
          </div>

          <div className="mt-6 text-center text-gray-300">
            <p className="text-sm">
              This circle is drawn using HTML5 Canvas API
            </p>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            Built with{" "}
            <span className="text-blue-400 font-semibold">React</span>,{" "}
            <span className="text-blue-400 font-semibold">TypeScript</span>,{" "}
            <span className="text-blue-400 font-semibold">Vite</span>, and{" "}
            <span className="text-blue-400 font-semibold">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
