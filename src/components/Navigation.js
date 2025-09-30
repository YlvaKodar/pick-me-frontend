import "../i18n";
import LanguageToggle from "./LanguageToggle";
import SubNavbar from "./SubNavbar";

function Navbar(){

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

        <div className="collapse navbar-collapse" id="navbarResponsive">
            <ul className="navbar-nav">
                <li className="nav-item">
                    <a className="nav-link js-scroll-trigger" href="#hello">Ylva kodar</a></li>

                <li className="nav-item">
                    <a className="nav-link" href="#about" data-bs-toggle="collapse" data-bs-target="#aboutSubmenu"
                       aria-expanded="false">
                        <span>Om mig</span>
                        <i className="fas fa-chevron-down"></i>
                    </a>

                    <SubNavbar/>

                </li>

                <li className="nav-item"><a className="nav-link js-scroll-trigger" href="#projects">Mina projekt</a></li>
                <li className="nav-item"><a className="nav-link js-scroll-trigger" href="#more">Annat jag gör</a></li>
                <li className="nav-item"><a className="nav-link js-scroll-trigger" href="#experience">CV</a></li>
            </ul>
        </div>
    </nav>

    );
}

export default Navbar;