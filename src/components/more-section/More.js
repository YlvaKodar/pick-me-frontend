import "../../i18n";
import {useTranslation} from 'react-i18next';

const More = () =>{

    const {t} = useTranslation();
    const more = t("more", {returnObjects: true});
    const music = more.music;
    const craft = more.craft;
    const nonsens = more.nonsens;
    const mediatags = more.mediatags;
    const buttons = more.buttons;
    const error = t("common.error", {returnObjects: true});


    return (
        <section className="resume-section" id="more">
            <div className="resume-section-content">
                <h2 className="mb-5">{more.title}</h2>
                <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
                    <div className="flex-grow-1">
                        <h3 className="mb-0">{music.head}</h3>
                        <div className="subheading mb-3">{music.subHead}</div>
                        <div className="mt-3">

                            <p className="pre-wrap">
                                {music.content.join('')}
                            </p>

                            <a href="https://sundmusik.com/product/ambra-fyrstammiga-favoriter-nothafte/"
                               className="btn btn-primary me-2" target="_blank">{buttons.ambraText}</a>
                        </div>
                    </div>
                </div>
                <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
                    <div className="flex-grow-1">
                        <h3 className="mb-0">{craft.head}</h3>
                        <div className="subheading mb-3">{craft.subHead}</div>

                        <p className="pre-wrap">
                            {craft.content.join('')}
                        </p>

                    </div>
                </div>
                <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
                    <div className="flex-grow-1">
                        <h3 className="mb-0">{nonsens.head}</h3>
                        <div className="subheading mb-3">{nonsens.subHead}</div>

                        <p className="pre-wrap">
                            {nonsens.content.join('')}
                        </p>

                        <div className="row">
                            <div className="col-md-6 mb-4">
                                <div className="video-container">
                                    <h5 className="mb-2">{mediatags.knut.head}</h5>
                                    <div className="ratio ratio-16x9 mb-2">
                                        <iframe src="https://www.youtube.com/embed/aV6m5jg17-k"
                                                title="Tjukondag knut 2023"
                                                loading="lazy"
                                                allowFullScreen></iframe>
                                    </div>
                                    <p className="text-muted small">
                                        {mediatags.knut.caption}</p>
                                </div>
                            </div>
                            <div className="col-md-6 mb-4">
                                <div className="video-container">
                                    <h5 className="mb-2">{mediatags.broadsheet.head}</h5>
                                    <div className="ratio ratio-16x9">
                                        <iframe src="https://www.youtube.com/embed/Mdab5uCHgjM"
                                                title="En sorgesam visa om sjukdom och nöd"
                                                loading="lazy"
                                                allowFullScreen></iframe>
                                    </div>
                                    <p className="text-muted small">
                                        {mediatags.broadsheet.caption}
                                    </p>

                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6 mb-4">
                                <div className="image-container">
                                    <h5 className="mb-2">{mediatags.carmina.head}</h5>
                                    <div className="ratio ratio-16x9 mb-2">
                                        <img src="/images/carmina.jpg"
                                             alt="Carmina Burana"
                                             className="img-fluid rounded"
                                             style={{width: '100%', height: '100%', objectFit: 'cover'}}/>
                                    </div>
                                    <p className="text-muted small">
                                        {mediatags.carmina.caption}
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-6 mb-4">
                                <div className="video-container">
                                    <h5 className="mb-2">{mediatags.moon.head}</h5>
                                    <div className="ratio ratio-16x9 mb-2">
                                        <video controls style={{width: '100%', height: '100%', objectFit: 'cover'}}>
                                            <source src="/videos/moon.mp4" type="video/mp4"/>
                                            <source src="/videos/moon.webm" type="video/webm"/>
                                            {error.videoError}
                                        </video>
                                    </div>
                                    <p className="text-muted small">
                                        {mediatags.moon.caption}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default More;
