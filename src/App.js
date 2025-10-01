import './App.css';
import "./i18n";
import {Trans, useTranslation} from 'react-i18next';
import Navigation from './components/navigation';
import About from './components/about-section';
import Hello from './components/hello-section';
import Projects from './components/projects-section';
import More from './components/more-section';
import CV from './components/cv-section';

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

          <CV/>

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
