import './App.css';
import "./i18n";
import {Trans, useTranslation} from 'react-i18next';
import Navigation from './components/navigation';
import About from './components/about-section';
import Hello from './components/hello-section';
import Projects from './components/projects-section';
import More from './components/more-section';



function App() {
  const {t} = useTranslation();
  return (
    <div className="App">

      <div id="page-top">

      <Navigation/>

        <div className="container-fluid p-0">

          <Hello/>

          <hr className="m-0"/>

          <About/>

          <hr className="m-0"/>

          <Projects/>

          <hr className="m-0"/>

          <More/>

          <hr className="m-0"/>

          { /*} CV */}
          <section className="resume-section" id="experience">
            <div className="resume-section-content">
              <h2 className="mb-5">{t("cv.title")}</h2>

              { /*} PDF Viewer */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h3 className="mb-0">{t("cv.head")}</h3>
                  <a href="assets/documents/cv.pdf" download="Ylva_CV.pdf" className="btn btn-primary"
                     data-sv="<i className=&quot;fas fa-download me-2&quot;></i>Ladda ner mitt CV"
                     data-en="<i className=&quot;fas fa-download me-2&quot;></i>Download my CV">
                    <i className="fas fa-download me-2"></i>Ladda ner mitt CV
                  </a>
                </div>

                { /*} PDF Embed (big screen) */}
                <div className="d-none d-md-block">
                  <embed src="/pdf/cv.pdf" type="application/pdf" width="100%" height="600px"/>
                </div>

                { /*} Link (small screen) */}
                <div className="d-md-none">
                  <div className="alert alert-info">
                    <i className="fas fa-info-circle me-2"></i>
                    <strong>Visa CV:</strong>
                    <a href="/pdf/cv.pdf" target="_blank" className="alert-link">
                      Klicka här för att öppna CV:t i en ny flik
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-3">
                <p className="text-muted"
                   data-sv="<small><i className=&quot;fas fa-exclamation-triangle me-1&quot;></i>
                    Kan du inte se CV:t? <a href=&quot;assets/documents/cv.pdf&quot; target=&quot;_blank&quot;>Öppna det i en ny flik här</a></small>"
                   data-en="<small><i className=&quot;fas fa-exclamation-triangle me-1&quot;></i>
                    Can't see my CV? <a href=&quot;assets/documents/cv.pdf&quot; target=&quot;_blank&quot;>Click here to open it in a new tag.</a></small>">
                  <small>
                    <i className="fas fa-exclamation-triangle me-1"></i>
                    Kan du inte se CV:t? <a href="/pdf/cv.pdf" target="_blank">Öppna det i en ny flik
                    här.</a>
                  </small>
                </p>
              </div>
            </div>
          </section>
          <a href="https://ylvakodar.github.io/LookWhosTalking/"
             target="_blank"
             className="floating-app-btn"
             title="Prova min webbapp Look Who's Talking">
            <i className="fas fa-play me-2"></i>
            <span className="floating-btn-text" data-sv="Prova min app" data-en="Try my web app">Prova min app</span>
          </a>
        </div>


      </div>


    </div>
  );
}

export default App;
