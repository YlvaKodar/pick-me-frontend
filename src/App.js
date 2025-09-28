import './App.css';
import {Trans, useTranslation} from 'react-i18next';
import StrengthList  from "./components/StrengthList";

function App() {

  const {t} = useTranslation();

  return (
    <div className="App">

      <div id="page-top">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top" id="sideNav">

        <a className="navbar-brand js-scroll-trigger" href="#page-top">
          <span className="d-block d-lg-none">Ylva kodar</span>
          <span className="d-none d-lg-block"><img className="img-fluid img-profile rounded-circle mx-auto mb-2"
                                               src="/images/profile.jpg" alt="me i guess"/></span>
        </a>


        <div className="language-toggle-container d-block">
          <button className="language-toggle" id="languageToggle" onClick="toggleLanguage()">
            <span id="currentLang">SV</span>
          </button>
        </div>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive"
                aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarResponsive">
          <ul className="navbar-nav">
            <li className="nav-item"><a className="nav-link js-scroll-trigger" href="#hello">Ylva kodar</a></li>
            <li className="nav-item">
              <a className="nav-link" href="#about" data-bs-toggle="collapse" data-bs-target="#aboutSubmenu"
                 aria-expanded="false">
                <span data-sv="Om mig" data-en="About me">Om mig</span>
                <i className="fas fa-chevron-down"></i>
              </a>
              <div className="collapse" id="aboutSubmenu">
                <ul className="list-unstyled">
                  <li><a className="nav-link sub-nav-link" href="#about" data-sv="Blir det vi?"
                         data-en="Will we hit it off?">Blir det vi?</a></li>
                  <li><a className="nav-link sub-nav-link" href="#why-code" data-sv="Varför kod?" data-en="Why coding?">Varför
                    kod?</a></li>
                  <li><a className="nav-link sub-nav-link" href="#education" data-sv="Min utbildning"
                         data-en="My coding education">Min utbildning</a></li>
                  <li><a className="nav-link sub-nav-link" href="#why-pick-me" data-sv="Varför välja mig?"
                         data-en="Why pick me?">Varför välja mig</a></li>
                </ul>
              </div>
            </li>
            <li className="nav-item"><a className="nav-link js-scroll-trigger" href="#projects" data-sv="Mina projekt"
                                    data-en="My projects">Mina projekt</a></li>
            <li className="nav-item"><a className="nav-link js-scroll-trigger" href="#more" data-sv="Annat jag gör"
                                    data-en="Other things I like">Annat jag gör</a></li>
            <li className="nav-item"><a className="nav-link js-scroll-trigger" href="#experience" data-sv="CV"
                                    data-en="CV">CV</a></li>
          </ul>
        </div>
      </nav>

      {/*} Page content*/ }
      <div className="container-fluid p-0">

        <section className="resume-section" id="hello">
          <div className="resume-section-content">
            <h1 className="mb-0">
              YLVA
              <span className="text-primary">KODAR</span>
            </h1>
            <div className="lead mb-5"></div>
            <p className="lead mb-5 pre-wrap">
              {t('about.ylvakodar.content', {returnObjects: true}).join('')}
            </p>


            <div className="social-icons">
              <a className="social-icon" href="mailto:ylva.frojmark@yh.nackademin.se"><i
                  className="fas fa-envelope"></i></a>
              <a className="social-icon" href="https://github.com/YlvaKodar" target="_blank" rel="noopener"><i
                  className="fab fa-github"></i></a>
              <a className="social-icon" href="https://www.linkedin.com/in/ylva-fr%C3%B6jmark-439a70338/"
                 target="_blank"
                 rel="noopener"><i className="fab fa-linkedin-in"></i></a>
            </div>
          </div>
        </section>

        <hr className="m-0"/>

        {/* About */}
        <section className="resume-section" id="about">
          <div className="resume-section-content">
            <h2 className="mb-5">{t("about.title")}</h2>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5" id="are-we-a-match">
              <div className="flex-grow-1">
                <div className="mt-3">
                  <h3 className="mb-0">{t("about.areWeAMatch.head")}</h3>
                  <p className="pre-wrap">
                    {t("about.areWeAMatch.content", {returnObjects: true}).join('')}
                  </p>
                </div>
              </div>
            </div>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5" id="why-code">
              <div className="flex-grow-1">
                <h3 className="mb-0">{t("about.whyCode.head")}</h3>
                <p className="pre-wrap">
                  {t("about.whyCode.content", {returnObjects: true}).join('')}
                </p>

                <button className="btn btn-outline-primary btn-sm mb-3" type="button"
                        data-bs-toggle="collapse" data-bs-target="#readMoreCode"
                        aria-expanded="false" aria-controls="readMoreCode">
                  <i className="fas fa-chevron-down me-1"></i>Mer om varför jag började koda ...
                </button>

                <div className="collapse" id="readMoreCode">
                  <p className="pre-wrap">
                    {t("about.whyCode.moreContent", {returnObjects: true}).join('')}
                  </p>
                </div>
              </div>
            </div>

            <div className="d-flex flex-column flex-md-row justify-content-between mb-5" id="education">
              <div className="flex-grow-1">
                <h3 className="mb-0">{t("about.education.head")}</h3>
                <p className="pre-wrap">
                  <Trans i18nKey="about.education.contentWithLink" components={{
                    1: <a href={t("about.education.link")} target="_blank" rel="noopener" />
                  }}
                  />
                  {t("about.education.content", {returnObjects: true}).join('')}
                </p>

                <ul className="list-inline dev-icons">
                  <li className="list-inline-item"><i className="devicon-java-plain colored"></i></li>
                  <li className="list-inline-item"><i className="devicon-kotlin-plain colored"></i></li>
                  <li className="list-inline-item"><i className="devicon-javascript-plain colored"></i></li>
                  <li className="list-inline-item"><i className="devicon-mysql-original colored"></i></li>
                  <li className="list-inline-item"><i className="devicon-html5-plain colored"></i></li>
                  <li className="list-inline-item"><i className="devicon-intellij-plain colored"></i></li>
                  <li className="list-inline-item"><i className="devicon-spring-original colored"></i></li>
                </ul>


              </div>
            </div>

            <div className="d-flex flex-column flex-md-row justify-content-between mb-5" id="why-pick-me">
              <div className="flex-grow-1">
                <h3 className="mb-0">{t("about.whyMe.head")}</h3>
                <div className="subheading mb-2">{t("about.whyMe.subHead")}</div>
                <p className="pre-wrap">
                  {t("about.whyMe.content", {returnObjects: true}).join('')}
                </p>
                <div className="subheading mb-2">{t("about.hardAnswer.subHead")}</div>
                <p className="pre-wrap">
                  {t("about.hardAnswer.content", {returnObjects: true}).join('')}
                </p>

                <button className="btn btn-outline-primary btn-sm mb-3" type="button"
                         data-bs-toggle="collapse" data-bs-target="#readMoreNpf"
                         aria-expanded="false" aria-controls="readMoreNPF">
                  <i className="fas fa-chevron-down me-1"></i>Mer om det ...
                </button>

                  <div className="collapse" id="readMoreNpf">

                  <p className="pre-wrap">
                    {t("about.hardAnswer.moreButtonContent.content1", {returnObjects: true}).join('')}
                  </p>

                  <p className="pre-wrap">
                    <Trans i18nKey="about.hardAnswer.moreButtonContent.npfList.item1" components={{
                      1: <a href={t("about.hardAnswer.moreButtonContent.links.neuroOne")} target="_blank" rel="noopener"/>
                    }}
                    />
                    <Trans i18nKey="about.hardAnswer.moreButtonContent.npfList.item2" components={{
                      1: <a href={t("about.hardAnswer.moreButtonContent.links.neuroTwo")} target="_blank" rel="noopener"/>
                    }}
                    />
                    <Trans i18nKey="about.hardAnswer.moreButtonContent.npfList.item3" components={{
                      1: <a href={t("about.hardAnswer.moreButtonContent.links.neuroThree")} target="_blank" rel="noopener"/>
                    }}
                    />
                  </p>

                  <p className="pre-wrap">
                    {t("about.hardAnswer.moreButtonContent.content2", {returnObjects: true}).join('')}
                  </p>

                </div>
                <div className="subheading mb-4">{t("about.strength.subHead")}</div>

                <StrengthList/>

              </div>
            </div>


          </div>
        </section>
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
                                allowfullscreen></iframe>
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
                                allowfullscreen></iframe>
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
