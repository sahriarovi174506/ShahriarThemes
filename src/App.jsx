import Counter from "./components/counter";
import Footer from "./components/footer";
import Header from "./components/header";
import Hero from "./components/hero";
import Projects from "./components/projects";
import Utilities from "./components/utilities";

function App() {
  return (
    <>
      <Utilities />
      <div className="App">
        <Header />
        <main>
          <Hero />
          <Projects />
          <Counter />
          <Footer />
        </main>
      </div>
    </>
  );
}

export default App;
