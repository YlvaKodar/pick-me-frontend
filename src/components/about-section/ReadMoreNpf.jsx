import "../../i18n";
import {LINKS} from '../../constants';
import {Trans, useTranslation} from 'react-i18next';

const ReadMoreNpf = () => {
    const {t} = useTranslation();
    const hardAnswer = t("about.hardAnswer.moreButtonContent", {returnObjects: true});

    return (
        <div>
            <p className="pre-wrap">
                {hardAnswer.content1.join('')}
            </p>

            <p className="pre-wrap">
                <Trans i18nKey={hardAnswer.npfList.item1} components={[
                    <a href={LINKS.about.neuroOne} target="_blank"
                          rel="noreferrer" aria-label="NPF info link"/>
                ]}
                />
                <Trans i18nKey={hardAnswer.npfList.item2} components={[
                    <a href={LINKS.about.neuroTwo} target="_blank"
                          rel="noreferrer" aria-label="NPF info link"/>
                ]}
                />
                <Trans i18nKey={hardAnswer.npfList.item3} components={[
                    <a href={LINKS.about.neuroThree} target="_blank"
                          rel="noreferrer" aria-label="NPF info link"/>
                ]}
                />
            </p>

            {/*<p className="pre-wrap">*/}
            {/*    {hardAnswer.content2.join('')}*/}
            {/*</p>*/}
        </div>
    );
}

export default ReadMoreNpf;