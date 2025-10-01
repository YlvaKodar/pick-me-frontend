import "../../i18n";
import {Trans, useTranslation} from 'react-i18next';

const Projects = () => {
    const {t} = useTranslation();
    const projects = t("projects", {returnObjects: true});
    const lookWhosTalking = projects.lookWhosTalking;
    const pixelKitten = projects.pixelKitten;
    const buttons = projects.buttons;
    const error = t("common.error", {returnObjects: true});

    return (
        <section className="resume-section" id="projects">
            <div className="resume-section-content">
                <h2 className="mb-5">{projects.title}</h2>
                <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
                    <div className="flex-grow-1">
                        <h3 className="mb-0">{lookWhosTalking.head}</h3>
                        <div className="subheading mb-3">{lookWhosTalking.subHead}</div>
                        <div className="mt-3">

                            <p className="pre-wrap">
                                {lookWhosTalking.content.join('')}
                            </p>

                            <a href="https://ylvakodar.github.io/LookWhosTalking/" className="btn btn-primary me-2"
                               target="_blank">{buttons.tryAppText}</a>
                            <a href="https://github.com/YlvaKodar/LookWhosTalking" className="btn btn-outline-primary"
                               target="_blank">{buttons.gitHubRepoText}</a>
                        </div>
                    </div>
                </div>
                <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
                    <div className="flex-grow-1">
                        <h3 className="mb-0">{pixelKitten.head}</h3>
                        <div className="subheading mb-3">{pixelKitten.subHead}</div>

                        <p className="pre-wrap">
                            {pixelKitten.content1.join('')}

                            <Trans i18nKey={pixelKitten.contentWithLink} components={{
                                1: <a href={pixelKitten.linkRyiSnow} target="_blank" rel="noopener"/>
                            }}
                            />
                            {pixelKitten.content2.join('')}
                        </p>

                        <div className="mb-3">
                            <div className="ratio ratio-16x9">
                                <video controls poster="/images/kitten-thumbnail.jpg"
                                       style={{width: '100%', height: '100%', objectFit: 'cover'}}>
                                    <source src="/videos/hero-kitten-demo.mp4" type="video/mp4"/>
                                    <source src="/videos/hero-kitten-demo.webm" type="video/webm"/>
                                    {error.videoError}
                                </video>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;