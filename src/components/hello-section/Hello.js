import "../../i18n";
import {useTranslation} from 'react-i18next';

const Hello = () =>{

    const {t} = useTranslation();
    const hello = t("hello.ylvakodar", {returnObjects: true});

    return (
        <section className="resume-section" id="hello">
            <div className="resume-section-content">
                <h1 className="mb-0">
                    YLVA
                    <span className="text-primary">KODAR</span>
                </h1>
                <div className="lead mb-5"></div>
                <p className="lead mb-5 pre-wrap">
                    {hello.content.join('')}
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
    );
};

export default Hello;