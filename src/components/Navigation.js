import "../i18n";
import LanguageToggle from "./LanguageToggle";
import Navbar from "./Navbar";

function Navigation(){

    return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top" id="sideNav">

        <a className="navbar-brand js-scroll-trigger" href="#page-top">
            <span className="d-block d-lg-none">Ylva kodar</span>
            <span className="d-none d-lg-block"><img className="img-fluid img-profile rounded-circle mx-auto mb-2"
                                                     src="/images/profile.jpg" alt="me i guess"/></span>
        </a>

        <LanguageToggle/>

        {<button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarResponsive"
                 aria-controls="navbarResponsive" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
        </button>}

        <Navbar/>

    </nav>
    );
}

export default Navigation;