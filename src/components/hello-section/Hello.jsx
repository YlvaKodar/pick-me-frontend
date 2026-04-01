import "../../i18n";
import {useTranslation} from 'react-i18next';
import {LINKS, ICONS } from '../../constants';

const Hello = () =>{

    const {t} = useTranslation();
    const hello = t("hello.ylvakodar", {returnObjects: true});
    const icon = ICONS.social;
    const link = LINKS.social;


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

                <div className={icon.classUl}>
                    <a className={icon.classLi} href={link.email} title={link.email}><i className={icon.classEnvelope}></i></a>
                    <a className={icon.classLi} href={link.github} target="_blank" rel="noreferrer"><i className={icon.classGithub}></i></a>
                    <a className={icon.classLi} href={link.jlaLinkedink} target="_blank" rel="noreferrer"><i className={icon.classJlaLinkedink}></i></a>
                </div>
            </div>
        </section>
    );
};

export default Hello;