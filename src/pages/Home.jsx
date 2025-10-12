import Counter from "../components/counter";
import DownloadButton from "../components/DownloadButton";
import FAQSection from "../components/faq";
import Footer from "../components/footer";
import Header from "../components/header";
import Hero from "../components/hero";
// import Marquee from "./components/marquee";
import Projects from "../components/projects";
import Utilities from "../components/utilities";

function Home() {
  return (
    <>
      <Utilities />
      <div className="home">
        <header>
          <Header />
        </header>
        <main>
          <Hero />
          <Projects />
          {/* <Marquee /> */}
          <DownloadButton
            downloadUrl="https://github.com/sahriarovi174506/spodge/archive/refs/heads/main.zip"
            templateKey="spodge_downloads" // Make sure this is a string, not undefined
            label="Download Template"
          />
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

export default Home;
