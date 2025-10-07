import "../../i18n";
import {Trans, useTranslation} from 'react-i18next';
import {ASSETS, LINKS} from '../../constants';

const Projects = () => {
    const {t} = useTranslation();
    const projects = t("projects", {returnObjects: true});
    const lookWhosTalking = projects.lookWhosTalking;
    const pixelKitten = projects.pixelKitten;
    const buttons = projects.buttons;
    const error = t("common.error", {returnObjects: true});
    const link = LINKS.projects
    const image = ASSETS.images;
    const video = ASSETS.videos;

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

                            <a href={link.lookWhosTalkingApp} className="btn btn-primary me-2"
                               target="_blank" rel="noreferrer">{buttons.tryAppText}</a>
                            <a href={link.lookWhosTalkingGithub} className="btn btn-outline-primary"
                               target="_blank" rel="noreferrer">{buttons.gitHubRepoText}</a>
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
                                1: <a href={pixelKitten.linkRyiSnow} target="_blank" rel="noreferrer" aria-label="Link to Ryi Snow's youtube tutorial"/>
                            }}
                            />
                            {pixelKitten.content2.join('')}
                        </p>

                        <div className="mb-3">
                            <div className="ratio ratio-16x9">
                                <video controls poster={image.thumbnailKitten}
                                       style={{width: '100%', height: '100%', objectFit: 'cover'}}>
                                    <source src={video.mp4Kitten} type="video/mp4"/>
                                    <source src={video.webmKitten} type="video/webm"/>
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