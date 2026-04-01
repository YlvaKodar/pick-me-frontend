import './App.css';
import Navigation from './components/navigation';
import About from './components/about-section';
import Hello from './components/hello-section';
import Projects from './components/projects-section';
import More from './components/more-section';
import CV from './components/cv-section';
// import Contact from './components/contact-section';
import {FloatingButton} from './components/common';

function App() {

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

          <hr className="m-0"/>

          {/*<Contact/>*/}

          <FloatingButton/>

        </div>
      </div>

    </div>
  );
}

export default App;
