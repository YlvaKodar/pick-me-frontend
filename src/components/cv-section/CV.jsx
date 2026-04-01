import "../../i18n";
import {Trans, useTranslation} from 'react-i18next';
import {ASSETS, LINKS} from '../../constants';

const CV = () =>{

    const {t} = useTranslation();
    const cv = t("cv", {returnObjects: true});
    const buttons = cv.buttons;
    const small = cv.smallScreen;
    const link = LINKS.cv;
    const pdf = ASSETS.pdf

    return (
        <section className="resume-section" id="experience">
            <div className="resume-section-content">
                <h2 className="mb-5">{cv.title}</h2>

                { /*} PDF Viewer */}
                <div className="mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h3 className="mb-0">{cv.head}</h3>
                        <a href={pdf.cv} download="Ylva_CV.pdf" className="btn btn-primary">
                            <i className="fas fa-download me-2"></i>{buttons.downloadText}
                        </a>
                    </div>

                    { /*} PDF Embed (big screen) */}
                    <div className="d-none d-md-block">
                        <embed src={pdf.cv} type="application/pdf" width="100%" height="600px"/>
                    </div>

                    { /*} Link (small screen) */}
                    <div className="d-md-none">
                        <div className="alert alert-info">
                            <i className="fas fa-info-circle me-2"></i>
                            <strong>{small.show}</strong>
                            <a href={pdf.cv} target="_blank" rel="noreferrer" className="alert-link">
                                {small.clickToSee}
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-3">
                    <p className="text-muted">
                        <small>
                            <i className="fas fa-exclamation-triangle me-1"></i>

                            <Trans i18nKey={cv.noSee} components={[
                                <a href={link} target="_blank" rel="noreferrer" aria-label="CV pfd link"/>
                            ]}
                            />

                        </small>
                    </p>
                </div>
            </div>
        </section>
    );
};

export default CV;