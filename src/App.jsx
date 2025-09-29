import Counter from "./components/counter";
import FAQSection from "./components/faq";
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
        <header>
          <Header />
        </header>
        <main>
          <Hero />
          <Projects />
          <Counter />
          <FAQSection />
        </main>
        <footer className="footer_area pt_100 pb_30">
          <Footer />
        </footer>
      </div>
    </>
  );
}

export default App;
