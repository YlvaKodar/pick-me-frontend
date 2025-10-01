import "../../i18n";
import {Trans, useTranslation} from 'react-i18next';
import ShowMoreButton from "./ShowMoreButton";
import StrengthList from "./StrengthList";
import ReadMoreWhyCode from "./ReadMoreWhyCode";
import ReadMoreNpf from "./ReadMoreNpf";


const About = () =>{
    const {t} = useTranslation();
    const about = t("about", {returnObjects: true});
    const match = about.areWeAMatch;
    const whyCode = about.whyCode;
    const education = about.education;
    const whyMe = about.whyMe;
    const hardAnswer = about.hardAnswer;
    const strength = about.strength;

  return (

      <section className="resume-section" id="about">
          <div className="resume-section-content">
              <h2 className="mb-5">{about.title}</h2>
              <div className="d-flex flex-column flex-md-row justify-content-between mb-5" id="are-we-a-match">
                  <div className="flex-grow-1">
                      <div className="mt-3">
                          <h3 className="mb-0">{match.head}</h3>
                          <p className="pre-wrap">
                              {match.content.join('')}
                          </p>
                      </div>
                  </div>
              </div>
              <div className="d-flex flex-column flex-md-row justify-content-between mb-5" id="why-code">
                  <div className="flex-grow-1">
                      <h3 className="mb-0">{whyCode.head}</h3>
                      <p className="pre-wrap">
                          {whyCode.content.join('')}
                      </p>

                      <ShowMoreButton tldrId={whyCode.moreButtonContent.id} tldrContent={<ReadMoreWhyCode/>}/>

                  </div>
              </div>

              <div className="d-flex flex-column flex-md-row justify-content-between mb-5" id="education">
                  <div className="flex-grow-1">
                      <h3 className="mb-0">{education.head}</h3>
                      <p className="pre-wrap">
                          <Trans i18nKey={education.contentWithLink} components={{
                              1: <a href={education.link} target="_blank" rel="noopener"/>
                          }}
                          />
                          {education.content.join('')}
                      </p>

                      <ul className="list-inline dev-icons">
                          <li className="list-inline-item"><i className="devicon-java-plain colored"></i></li>
                          <li className="list-inline-item"><i className="devicon-kotlin-plain colored"></i></li>
                          <li className="list-inline-item"><i className="devicon-javascript-plain colored"></i></li>
                          <li className="list-inline-item"><i className="devicon-mysql-original colored"></i></li>
                          <li className="list-inline-item"><i className="devicon-html5-plain colored"></i></li>
                          <li className="list-inline-item"><i className="devicon-intellij-plain colored"></i></li>
                          <li className="list-inline-item"><i className="devicon-spring-original colored"></i></li>
                      </ul>


                  </div>
              </div>

              <div className="d-flex flex-column flex-md-row justify-content-between mb-5" id="why-pick-me">
                  <div className="flex-grow-1">
                      <h3 className="mb-0">{whyMe.head}</h3>
                      <div className="subheading mb-2">{whyMe.subHead}</div>
                      <p className="pre-wrap">
                          {whyMe.content.join('')}
                      </p>
                      <div className="subheading mb-2">{hardAnswer.subHead}</div>
                      <p className="pre-wrap">
                          {hardAnswer.content.join('')}
                      </p>

                      <ShowMoreButton tldrId={hardAnswer.moreButtonContent.id} tldrContent={<ReadMoreNpf/>}/>

                      <div className="subheading mb-4">{strength.subHead}</div>

                      <StrengthList/>

                  </div>
              </div>
          </div>
      </section>
    );
};

export default About;