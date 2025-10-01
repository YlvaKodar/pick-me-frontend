import './App.css';
import "./i18n";
import {Trans, useTranslation} from 'react-i18next';
import Navigation from './components/navigation';
import About from './components/about-section';
import Hello from './components/hello-section';



function App() {
  const {t} = useTranslation();
  return (
    <div className="App">

      <div id="page-top">

      <Navigation/>

      {/* Page content*/ }
      <div className="container-fluid p-0">

        <Hello/>

        <hr className="m-0"/>

        <About/>

        <hr className="m-0"/>

        { /*} Projects */}
        <section className="resume-section" id="projects">
          <div className="resume-section-content">
            <h2 className="mb-5">{t("projects.title")}</h2>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
              <div className="flex-grow-1">
                <h3 className="mb-0">{t("projects.lookWhosTalking.head")}</h3>
                <div className="subheading mb-3">{t("projects.lookWhosTalking.subHead")}</div>
                <div className="mt-3">

                  <p className="pre-wrap">
                    {t("projects.lookWhosTalking.content", {returnObjects: true}).join('')}
                  </p>

                  <a href="https://ylvakodar.github.io/LookWhosTalking/" className="btn btn-primary me-2"
                     target="_blank" data-sv="Prova Look Who's Talking" data-en="Try Look Who's Talking">Prova
                    Look Who's Talking</a>
                  <a href="https://github.com/YlvaKodar/LookWhosTalking" className="btn btn-outline-primary"
                     target="_blank" data-sv="GitHub-repo" data-en="GitHub repo">GitHub-repo</a>
                </div>
              </div>
            </div>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
              <div className="flex-grow-1">
                <h3 className="mb-0">{t("projects.pixelKitten.head")}</h3>
                <div className="subheading mb-3">{t("projects.pixelKitten.subHead")}</div>

                <p className="pre-wrap">
                  {t("projects.pixelKitten.content1", {returnObjects: true}).join('')}

                  <Trans i18nKey="projects.pixelKitten.contentWithLink" components={{
                    1: <a href={t("projects.pixelKitten.linkRyiSnow")} target="_blank" rel="noopener" />
                  }}
                />
                  {t("projects.pixelKitten.content2", {returnObjects: true}).join('')}
                </p>

                <div className="mb-3">
                  <div className="ratio ratio-16x9">
                    <video controls poster="/images/kitten-thumbnail.jpg"
                           style={{width: '100%', height: '100%', objectFit: 'cover'}}>
                      <source src="/videos/hero-kitten-demo.mp4" type="video/mp4"/>
                      <source src="/videos/hero-kitten-demo.webm" type="video/webm"/>
                      Video not supported by browser.
                    </video>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <hr className="m-0"/>

        { /* More*/}
        <section className="resume-section" id="more">
          <div className="resume-section-content">
            <h2 className="mb-5">{t("more.title")}</h2>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
              <div className="flex-grow-1">
                <h3 className="mb-0">{t("more.music.head")}</h3>
                <div className="subheading mb-3">{t("more.music.subHead")}</div>
                <div className="mt-3">

                  <p className="pre-wrap">
                    {t("more.music.content", {returnObjects: true}).join('')}
                  </p>

                  <a href="https://sundmusik.com/product/ambra-fyrstammiga-favoriter-nothafte/"
                     className="btn btn-primary me-2" target="_blank" data-sv="Ambras nothäfte"
                     data-en="Ambra's sheet music">Ambras nothäfte</a>
                </div>
              </div>
            </div>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
              <div className="flex-grow-1">
                <h3 className="mb-0">{t("more.craft.head")}</h3>
                <div className="subheading mb-3">{t("more.craft.subHead")}</div>

                <p className="pre-wrap">
                  {t("more.craft.content", {returnObjects: true}).join('')}
                </p>

              </div>
            </div>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
              <div className="flex-grow-1">
                <h3 className="mb-0">{t("more.nonsens.head")}</h3>
                <div className="subheading mb-3">{t("more.nonsens.subHead")}</div>

                <p className="pre-wrap">
                  {t("more.nonsens.content", {returnObjects: true}).join('')}
                </p>

                <div className="row">
                  <div className="col-md-6 mb-4">
                    <div className="video-container">
                      <h5 className="mb-2">{t("more.mediatags.knut.head")}</h5>
                      <div className="ratio ratio-16x9 mb-2">
                        <iframe src="https://www.youtube.com/embed/aV6m5jg17-k"
                                title="Tjukondag knut 2023"
                                loading="lazy"
                                allowFullScreen></iframe>
                      </div>
                      <p className="text-muted small">
                        {t("more.mediatags.knut.caption")}</p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-4">
                    <div className="video-container">
                      <h5 className="mb-2">{t("more.mediatags.broadsheet.head")}</h5>
                      <div className="ratio ratio-16x9">
                        <iframe src="https://www.youtube.com/embed/Mdab5uCHgjM"
                                title="En sorgesam visa om sjukdom och nöd"
                                loading="lazy"
                                allowFullScreen></iframe>
                      </div>
                      <p className="text-muted small">
                        {t("more.mediatags.broadsheet.caption")}
                      </p>

                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-4">
                    <div className="image-container">
                      <h5 className="mb-2">{t("more.mediatags.carmina.head")}</h5>
                      <div className="ratio ratio-16x9 mb-2">
                        <img src="/images/carmina.jpg"
                             alt="Carmina Burana"
                             className="img-fluid rounded"
                             style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
                      </div>
                      <p className="text-muted small">
                        {t("more.mediatags.carmina.caption")}
                      </p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-4">
                    <div className="video-container">
                      <h5 className="mb-2">{t("more.mediatags.moon.head")}</h5>
                      <div className="ratio ratio-16x9 mb-2">
                        <video controls style={{width: '100%', height: '100%', objectFit: 'cover'}}>
                          <source src="/videos/moon.mp4" type="video/mp4"/>
                          <source src="/videos/moon.webm" type="video/webm"/>
                          Video not supported by browser.
                        </video>
                      </div>
                      <p className="text-muted small">
                        {t("more.mediatags.moon.caption")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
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

              { /*} PDF Embed (big screen) */ }
              <div className="d-none d-md-block">
                <embed src="/pdf/cv.pdf" type="application/pdf" width="100%" height="600px"/>
              </div>

              { /*} Link (small screen) */ }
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
