import './App.css';
import { useTranslation } from 'react-i18next';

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
                  "PLACEHOLDER LINKS"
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
                    "PLACEHOLDER HARD ANSWER LINKS"
                  </p>
                </div>
                <div className="subheading mb-4" data-sv="Nu ska jag berätta varför det som har varit jobbigt för mig kan bli en
                        fördel för dig" data-en="Here's why this might be great news to you:">Nu ska jag berätta varför
                  det som har varit jobbigt för mig kan bli en
                  fördel för dig
                </div>

                <ul className="list-unstyled">
                  <li className="interactive-list-item">
                    <div className="strength-header subheading" data-target="strength1"
                         data-sv="• Jag känner mig själv." data-en="• I know myself. I mean really.">
                      • Jag känner mig själv.
                    </div>
                    <div className="strength-content" id="strength1"
                         data-sv="Jag har tvingats lägga många år på att ta reda på vem jag är, hur jag fungerar och vad
                                jag
                                behöver för att må bra. Jag vet var jag har mig, och det kommer du också att veta."
                         data-en="I've had to spend many years figuring out who I am, how I function; my strengths and my limitations.
                                 And while working on that, I also learned a lot about others.
                                 The result is that I know where I have myself better than most people do. And you will know that too.">
                      Jag har tvingats lägga många år på att ta reda på vem jag är, hur jag fungerar och vad
                      jag
                      behöver för att må bra. Jag vet var jag har mig, och det kommer du också att veta.
                    </div>
                  </li>

                  <li className="interactive-list-item">
                    <div className="strength-header subheading" data-target="strength2" data-sv="• Jag är smart."
                         data-en="• I'm smart.">
                      • Jag är smart.
                    </div>
                    <div className="strength-content" id="strength2"
                         data-sv="Lika värdelös som jag är på att &quot;ha många bollar i luften&quot; och &quot;vara spindeln i nåt
                            nät&quot;,
                            lika bra är jag på att hitta kreativa lösningar på komplexa problem, förstå övergripande
                            strukturer och se detaljer
                            andra missar."
                         data-en="As useless as I am when it comes to multitasking, housekeeping or frankly even brushing my own darn teeth without losing track,
                            as good am I at finding creative solutions to complex problems, understanding overall
                            structures and seeing details
                            others miss. (I'd rather have the former but what can you do?)">
                      Lika värdelös som jag är på att "ha många bollar i luften" och "vara spindeln i nåt
                      nät",
                      lika bra är jag på att hitta kreativa lösningar på komplexa problem, förstå övergripande
                      strukturer och se detaljer
                      andra missar.
                    </div>
                  </li>

                  <li className="interactive-list-item">
                    <div className="strength-header subheading" data-target="strength3"
                         data-sv="• Jag jobbar inte med floskler och tomma löften."
                         data-en="• I don't do platitudes and empty promises.">
                      • Jag jobbar inte med floskler och tomma löften.
                    </div>
                    <div className="strength-content" id="strength3"
                         data-sv="Säger jag att jag är bra på något, så är det för att jag är det. På samma sätt är jag
                                öppen
                                med vad jag inte kan, vad jag behöver gå igenom igen, eller vad jag känner mig osäker
                                på."
                         data-en="I just don't care for them. If I'm gonna sell you on something, I'd rather know that it's
                                 something I can deliver. So if I tell you that I'm good
                                at something, it's usually because I am. In the same way, I'll be honest about what I can't do,
                                what I need to go through again, or what I feel unsure about.">
                      Säger jag att jag är bra på något, så är det för att jag är det. På samma sätt är jag
                      öppen
                      med vad jag inte kan, vad jag behöver gå igenom igen, eller vad jag känner mig osäker
                      på.
                    </div>
                  </li>

                  <li className="interactive-list-item">
                    <div className="strength-header subheading" data-target="strength4"
                         data-sv="• Jag ställer höga krav på det jag gör."
                         data-en="• I set high standards for my work.">
                      • Jag ställer höga krav på det jag gör.
                    </div>
                    <div className="strength-content" id="strength4"
                         data-sv="Jag gillar när saker jag jobbar med blir bra. Därför brukar jag se till att de blir det."
                         data-en="I like it when things I work on turn out well, so I usually make sure they do.">
                      Jag gillar när saker jag jobbar med blir bra. Därför brukar jag se till att de blir det.
                    </div>
                  </li>

                  <li className="interactive-list-item">
                    <div className="strength-header subheading" data-target="strength5"
                         data-sv="• Jag är pragmatisk." data-en="• I am pragmatic.">
                      • Jag är pragmatisk.
                    </div>
                    <div className="strength-content" id="strength5"
                         data-sv="Jag vet att bra lösningar är anpassade efter hur verkligheten är, inte hur jag vill att
                                den
                                ska vara. Men jag vet också att det vi upplever som sant, verkligt eller normalt, rätt
                                ofta bara är invanda idéer och rutiner som det är dags att lämna bakom sig."
                         data-en="I know that in order to really solve a problem, you need to adjust the solution
                                 to the world such as it is, and not such as you’d like it to be. But I also know that lots of
                                 things in this world really aren’t as fixed as we tend to perceive them, so it’s always worth
                                 exploring the possibility of turning them upside down.">
                      Jag vet att bra lösningar är anpassade efter hur verkligheten är, inte hur jag vill att
                      den
                      ska vara. Men jag vet också att det vi upplever som sant, verkligt eller normalt, rätt
                      ofta bara är invanda idéer och rutiner som det är dags att lämna bakom sig.
                    </div>
                  </li>

                  <li className="interactive-list-item">
                    <div className="strength-header subheading" data-target="strength7"
                         data-sv="• Jag är fokuserad." data-en="• I am focused.">
                      • Jag är fokuserad.
                    </div>
                    <div className="strength-content" id="strength7" data-sv="Jag gillar att fokusera på att jobba när jag jobbar, och på att vara ledig när jag är
                                ledig.
                                Jag vet att om jag låter min hjärna vila när den behöver, kommer den att vara fokuserad,
                                effektiv och noggrann när jag behöver den
                                till jobbet."
                         data-en="I like to focus on work when I'm working, and on other things when I'm not.">
                      Jag gillar att fokusera på att jobba när jag jobbar, och på att vara ledig när jag är
                      ledig.
                      Jag vet att om jag låter min hjärna vila när den behöver, kommer den att vara fokuserad,
                      effektiv och noggrann när jag behöver den
                      till jobbet.
                    </div>
                  </li>

                  <li className="interactive-list-item">
                    <div className="strength-header subheading" data-target="strength8"
                         data-sv="• Allt jag vill är att hitta rätt plats och stanna där."
                         data-en="• All I want is to find the right place and stay there.">
                      • Allt jag vill är att hitta rätt plats och stanna där.
                    </div>
                    <div className="strength-content" id="strength8" data-sv="Jag bryr mig inte om höga löner och fina titlar. Jag bryr mig om att trivas där jag är,
                                att
                                göra något som känns meningsfullt och att känna att jag gör det bra."
                         data-en="I don't care about high salaries and fancy titles. I care about being happy where I am, doing something that feels meaningful,
                                 and knowing that I'm doing it well.">
                      Jag bryr mig inte om höga löner och fina titlar. Jag bryr mig om att trivas där jag är,
                      att
                      göra något som känns meningsfullt och att känna att jag gör det bra.
                    </div>
                  </li>

                  <li className="interactive-list-item">
                    <div className="strength-header subheading" data-target="strength9" data-sv="• Jag presterar bra även under förutsättningar som är dåliga för mig. Bara jag slipper
                                göra det jämt."
                         data-en="• I perform well even under conditions that are bad for me. As long as I don't have to do it all the time.">
                      • Jag presterar bra även under förutsättningar som är dåliga för mig. Bara jag slipper
                      göra det jämt.
                    </div>
                    <div className="strength-content" id="strength9" data-sv="Att jobba med tonåringar är att konstant bli avbruten i sina tankebanor. Att ideligen
                                skifta
                                från att vara administratör, kommunikatör, inspiratör; samtalsstöd, bollblank, vän;
                                hjälplärare, ordningsvakt, guide. Det är att
                                försöka höra sina egna tankar över 20 rastlösa trettonåringar i en stenkorridor. Inget
                                av det här passar mig över huvud taget. Men jag
                                gjorde det ändå och jag gjorde det bra." data-en="Working with teenagers means never being able to finish your train of thoughts without interruptions.
                                It means constantly having to switch between being an administrator, a communicator, an inspirer; emotional support, rubber duck, friend;
                                teaching assistant, security guard, guide. It is trying to hear your own thoughts over 20 restless thirteen-year-olds in a tiny room. None
                                of this suits me at all. But I did it anyway and I did it well.">
                      Att jobba med tonåringar är att konstant bli avbruten i sina tankebanor. Att ideligen
                      skifta
                      från att vara administratör, kommunikatör, inspiratör; samtalsstöd, bollblank, vän;
                      hjälplärare, ordningsvakt, guide. Det är att
                      försöka höra sina egna tankar över 20 rastlösa trettonåringar i en stenkorridor. Inget
                      av det här passar mig över huvud taget. Men jag
                      gjorde det ändå och jag gjorde det bra.
                    </div>
                  </li>
                </ul>
              </div>
            </div>


          </div>
        </section>
        <hr className="m-0"/>

        { /*} Projects */}
        <section className="resume-section" id="projects">
          <div className="resume-section-content">
            <h2 className="mb-5" data-sv="Projekt" data-en="Projects">Projekt</h2>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
              <div className="flex-grow-1">
                <h3 className="mb-0">Look Who's Talking</h3>
                <div className="subheading mb-3" data-sv="Vilka får höras på era möten?"
                     data-en="Whose voices are heard at your meetings?">Vilka får höras på era möten?
                </div>
                <div className="mt-3">
                  <p data-sv="Look Who's Talking är ett verktyg menat att synliggöra hur talartid fördelas i könsblandade
                            mötesgrupper. Studier visar att den egna upplevelsen av hur rättvist talartiden fördelats,
                            oftast stämmer dåligt med verkligheten, särskilt hos den privilegierade gruppen. Men ett
                            synliggörande av oönskade mönster kan leda till förbättrad möteskultur.

                            <br /><br />Appen är ett tidtagar-verktyg som kan användas under möten. Resultatet av
                            sammanställs i diagram som kan sparas ner i pdf-format.
                            Den nuvarande webbappen är en prototyp; slutmålet är en PWA-app med utökad funktionalitet
                            för till exempel inloggning, datalagring och statistik-vy för strukturella förändringar över
                            tid.

                            <br /><br />Appen är framtagen i samarbete med GenderBalance.se."
                     data-en="Look Who's Talking is a tool intended to visualize how speaking time
                            is distributed in gender-mixed meetings. Studies have shown that our perception of how fairly speaking time
                            has been distributed, rarely tallies with reality – we usually reckon it’s been a fair share if men did about
                            75&nbsp;% of the talking (i’m sorry, just google it). But seeing these unwanted speaking patterns, is a good first step towards a more inclusive meeting culture.

                            <br /><br />This app is a timer tool that can be used to collect data during meetings. The results
                            are compiled in diagrams, and can be saved in PDF format.
                            The current web app is a prototype; the end goal is a PWA with extended functionality,
                            such as login, data storage and diagrams showing structural changes over
                            time.

                            <br /><br />The app is developed in collaboration with GenderBalance.se.
                            ">Look Who's Talking är ett verktyg menat att synliggöra hur talartid
                    fördelas i könsblandade
                    mötesgrupper. Studier visar att den egna upplevelsen av hur rättvist talartiden fördelats,
                    oftast stämmer dåligt med verkligheten, särskilt hos den privilegierade gruppen. Men ett
                    synliggörande av oönskade mönster kan leda till förbättrad möteskultur.

                    <br /><br />Appen är ett tidtagar-verktyg som kan användas under möten. Resultatet av
                      sammanställs i diagram som kan sparas ner i pdf-format.
                      Den nuvarande webbappen är en prototyp; slutmålet är en PWA-app med utökad funktionalitet
                      för till exempel inloggning, datalagring och statistik-vy för strukturella förändringar över
                      tid.

                      <br /><br />Appen är framtagen i samarbete med GenderBalance.se. </p>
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
                <h3 className="mb-0">Pixel Kitten</h3>
                <div className="subheading mb-3">2D Java puzzle game</div>
                <p data-sv="Pixel Kitten är hobbyprojektet jag plockat upp av och till sedan jag började lära mig Java. Jag
                        var på jakt efter ett
                        lustfyllt sidoprojekt som kunde tjäna både som avslappning och repetition, när jag snubblade
                        över RyiSnows youtube-tutorial
                        <a href=&quot;https://www.youtube.com/playlist?list=PL_QPQmz5C6WUF-pOQDsbsKbaBZqXj4qSq&quot;
                    target=&quot;_blank&quot;>How to Make a 2D Game in Java</a>
                    . Till skillnad från Ryi
                    siktar
                    jag inte på ett RPG adventure game. Istället hoppas jag förr eller senare kunna presentera
                    pusselspelet Pixel Kitten, där en ensam pixelhjälte
                    tvingas riskera alla sina nio liv bland mördarråttor och ändlösa labyrinter. Du hittar en teaser
                    nedan. Men Pixel Kitten är ett slumrande projekt, så håll inte andan&nbsp;..."

                   data-en="Pixel Kitten is the hobby project I've picked up on and off since I started learning Java. I
                    was looking for a
                    fun side project that could serve as both relaxation and rehearsal, when I stumbled
                    over RyiSnow's youtube tutorial
                    <a href=&quot;https://www.youtube.com/playlist?list=PL_QPQmz5C6WUF-pOQDsbsKbaBZqXj4qSq&quot;
                     target=&quot;_blank&quot;>How to Make a 2D Game in Java</a>
                    . Unlike Ryi
                    I'm not aiming for an RPG adventure game. Instead, I hope one day to present
                    the puzzle game Pixel Kitten, where a lone pixel hero
                    is forced to risk all nine lives among killer rats and endless mazes. You’ll find a teaser
                    below. But Pixel Kitten is a dormant project, so don't hold your breath&nbsp;...
                    ">
                  Pixel Kitten är hobbyprojektet jag plockat upp av och till sedan jag började lära mig Java. Jag
                  var på jakt efter ett
                  lustfyllt sidoprojekt som kunde tjäna både som avslappning och repetition, när jag snubblade
                  över RyiSnows youtube-tutorial
                  <a href="https://www.youtube.com/playlist?list=PL_QPQmz5C6WUF-pOQDsbsKbaBZqXj4qSq"
                     target="_blank">How to Make a 2D Game in Java</a>
                  . Till skillnad från Ryi
                  siktar
                  jag inte på ett RPG adventure game. Istället hoppas jag förr eller senare kunna presentera
                  pusselspelet Pixel Kitten, där en ensam pixelhjälte
                  tvingas riskera alla sina nio liv bland mördarråttor och ändlösa labyrinter. Du hittar en teaser
                  nedan. Men Pixel Kitten är ett slumrande projekt, så håll inte andan ...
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

        { /* More*/ }
        <section className="resume-section" id="more">
          <div className="resume-section-content">
            <h2 className="mb-5" data-sv="Annat jag gör" data-en="Other things I like to do">Annat jag gör</h2>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
              <div className="flex-grow-1">
                <h3 className="mb-0" data-sv="Ylva sjunger" data-en="Music">Ylva sjunger</h3>
                <div className="subheading mb-3" data-sv="Folksång och körnoter"
                     data-en="Folk songs and musical scores">Folksång och körnoter
                </div>
                <div className="mt-3">
                  <p data-sv="Ett av mitt livs stora kärlekar är den vokala
                            folkmusiken. Skälen är för många och för stora,
                            så jag nöjer mig med att säga att det
                            finns få saker så gripande som en överkrusad folklig koral, eller så suggestiva som en
                            riktigt köttig medeltida ballad. Jag är periodvis
                            verksam som musiker med egen firma, men mitt musicerande är framförallt rekreativt.

                            <br /><br />Just nu är jag framför allt aktiv i folk-kvartetten Ambra, som arrangerar och
                            framför europeisk folkmusik.
                            Syftet är inte att återskapa, utan att tolka, tradera och vara en liten del av en levande
                            tradition. Tack vare Ambra får jag utforska
                            nya vokaltraditioner, och möta sånger, berättelser, språk och traditioner som jag annars
                            aldrig skulle kommit i kontakt med.

                            <br /><br />Vokal musiktradition är till stor del monofon. Men jag är en stämsångsfantast och
                            jag vill kunna sjunga folkliga visor i polyfona arr,
                            utan att förlora musikens säregna prägel. Det är skälet till att jag började skriva egna
                            arr. Jag arrangerar (främst svensk) folkmusik för
                            fyrstämmig damkör. Några av dem finns till försäljning, styckvis eller i Ambras nothäfte."
                     data-en="One of the great loves of my life is vocal folk songs. The reasons are endless,
                            so for now, let me just state the fact that
                            there are few things as moving as an overly ornate chorale, or as hauntingly suggestive and ruthless as a
                            sanguine medieval ballad.

                            <br /><br />Right now I am mainly active in the vocal folk quartet Ambra. Ambra arranges and
                            performs European folk music.
                            The aim is not to recreate, but to interpret, transmit and, by doing so, participate in a living oral
                            tradition. Thanks to Ambra I get to explore
                            unfamiliar vocal traditions and encounter songs, stories, languages and traditions that I would otherwise
                            never have come into contact with.

                            <br /><br />Our vocal tradition is largely monophonic. But I want to be able to sing traditional songs in polyphonic
                            arrangements. And so I started to write musical arrangements of (mainly Swedish) folk songs for
                            four-part women's choir. Some of them are available for purchase, individually or in Ambra's sheet music booklet.
                            ">

                    Ett av mitt livs stora kärlekar är den vokala
                    folkmusiken. Skälen är för många och för stora,
                    så jag nöjer mig med att säga att det
                    finns få saker så gripande som en överkrusad folklig koral, eller så suggestiva som en
                    riktigt köttig medeltida ballad. Jag är periodvis
                    verksam som musiker med egen firma, men mitt musicerande är framförallt rekreativt.

                    <br /><br />Just nu är jag framför allt aktiv i folk-kvartetten Ambra, som arrangerar och
                      framför europeisk folkmusik.
                      Syftet är inte att återskapa, utan att tolka, tradera och vara en liten del av en levande
                      tradition. Tack vare Ambra får jag utforska
                      nya vokaltraditioner, och möta sånger, berättelser, språk och traditioner som jag annars
                      aldrig skulle kommit i kontakt med.

                      <br /><br />Vokal musiktradition är till stor del monofon. Men jag är en stämsångsfantast och
                        jag vill kunna sjunga folkliga visor i polyfona arr,
                        utan att förlora musikens säregna prägel. Det är skälet till att jag började skriva egna
                        arr. Jag arrangerar (främst svensk) folkmusik för
                        fyrstämmig damkör. Några av dem finns till försäljning, styckvis eller i Ambras nothäfte.
                  </p>
                  <a href="https://sundmusik.com/product/ambra-fyrstammiga-favoriter-nothafte/"
                     className="btn btn-primary me-2" target="_blank" data-sv="Ambras nothäfte"
                     data-en="Ambra's sheet music">Ambras nothäfte</a>
                </div>
              </div>
            </div>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
              <div className="flex-grow-1">
                <h3 className="mb-0" data-sv="Ylva skapar" data-en="Craft and creativity">Ylva skapar</h3>
                <div className="subheading mb-3" data-sv="Hantverk och skapande" data-en="Yarn and fabrics">Hantverk och
                  skapande
                </div>
                <p data-sv="Jag gillar textilt hantverk. Jag syr, stickar och nålbinder. Men det får vi prata mer om en annan
                        gång." data-en="Coming soon ...">Jag gillar textilt hantverk. Jag syr, stickar och nålbinder.
                  Men det får vi prata mer om en annan
                  gång.
                </p>
              </div>
            </div>
            <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
              <div className="flex-grow-1">
                <h3 className="mb-0" data-sv="Ylva leker" data-en="Nothing useful what so ever">Ylva leker</h3>
                <div className="subheading mb-3" data-sv="Jag tar trams på stort allvar"
                     data-en="Taking nonsense seriously">Jag tar trams på stort allvar
                </div>
                <p data-sv="" data-en="Complex games and overambitious nonsense. Stupid theme parties,
                    unnecessarily complicated gingerbread houses,
                    stop motion films that no one sees
                    and the endless planning of the next, useless project. I have a lot to be grateful for,
                    but most of all I'm grateful that I get to live my life with someone who loves playing as much as I do.
                    ">
                  Komplexa spel och överambitiösa lekar. Dumma temafester,
                  onödigt komplicerade pepparkaksbyggen,
                  stop motion-filmer som ingen orkar se till slut
                  och ständigt tramsande för tramsandets skull. Man orkar inte alltid. Men när man orkar, då ska
                  man. Jag har mycket att vara tacksam för,
                  men mest tacksam är jag för att jag får leva mitt liv med någon som känner likadant.
                </p>
                <div className="row">
                  <div className="col-md-6 mb-4">
                    <div className="video-container">
                      <h5 className="mb-2">Tjukondag Knut 2023</h5>
                      <div className="ratio ratio-16x9 mb-2">
                        <iframe src="https://www.youtube.com/embed/aV6m5jg17-k"
                                title="Tjukondag knut 2023"
                                loading="lazy"
                                allowfullscreen></iframe>
                      </div>
                      <p className="text-muted small" data-sv="Vår första pepparkaks-stop motion. Varning för starka
                                    scener." data-en="Our first gingerbread stop motion.">Vår första pepparkaks-stop motion. Varning för
                        starka
                        scener.</p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-4">
                    <div className="video-container">
                      <h5 className="mb-2">En sorgesam visa om sjukdom och nöd</h5>
                      <div className="ratio ratio-16x9">
                        <iframe src="https://www.youtube.com/embed/Mdab5uCHgjM"
                                title="En sorgesam visa om sjukdom och nöd"
                                loading="lazy"
                                allowfullscreen></iframe>
                      </div>
                      <p className="text-muted small" data-sv="En alldeles för lång, skillingtrycks-inspirerad
                                    pandemi-visa." data-en="A broadsheet inspired pandemic song.">En alldeles för lång,
                        skillingtrycks-inspirerad
                        pandemi-visa.
                      </p>

                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-4">
                    <div className="image-container">
                      <h5 className="mb-2">Carmina Gutlandia</h5>
                      <div className="ratio ratio-16x9 mb-2">
                        <img src="/images/carmina.jpg"
                             alt="Carmina Burana"
                             className="img-fluid rounded"
                             style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
                      </div>
                      <p className="text-muted small" data-sv="Cards against humanity's schmedeltida plastsyrra."
                         data-en="Cards against humanity's poor, schmedieval relation.">Cards against humanity's schmedeltida plastsyrra.
                      </p>
                    </div>
                  </div>
                  <div className="col-md-6 mb-4">
                    <div className="video-container">
                      <h5 className="mb-2">Paper Moon</h5>
                      <div className="ratio ratio-16x9 mb-2">
                        <video controls style={{width: '100%', height: '100%', objectFit: 'cover'}}>
                          <source src="/videos/moon.mp4" type="video/mp4"/>
                            <source src="/videos/moon.webm" type="video/webm"/>
                              Video not supported by browser.
                        </video>
                      </div>
                      <p className="text-muted small" data-sv="En tjurig pappersmåne." data-en="A grumpy paper moon.">
                        En tjurig pappersmåne.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <hr className="m-0"/>

        { /*} CV */ }
        <section className="resume-section" id="experience">
          <div className="resume-section-content">
            <h2 className="mb-5">CV</h2>

            { /*} PDF Viewer */ }
            <div className="mb-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="mb-0" data-sv="Mitt CV" data-en="My CV (only in Swedish)">Mitt CV</h3>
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
                  Kan du inte se CV:t? <a href="assets/documents/cv.pdf" target="_blank">Öppna det i en ny flik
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
