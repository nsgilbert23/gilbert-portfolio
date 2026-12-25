import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Labs from "./components/Labs";
import Education from "./components/Education";
import Contact from "./components/Contact";

function App() {
  return <div className="min-h-screen bg-slate-950 text-white"><Navbar /><main><Hero /><About /><Skills /><Projects /><Labs /><Education /><Contact /></main><footer className="border-t border-white/5 px-6 py-6 text-center text-sm text-slate-500">© {new Date().getFullYear()} Gilbert Nsengimana · Rwanda</footer></div>;
}
export default App;
