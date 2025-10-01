import "../../i18n";
import {useTranslation} from 'react-i18next';

const ReadMoreWhyCode = () => {
    const {t} = useTranslation();
    const whyCode = t("about.whyCode.moreButtonContent.content", {returnObjects: true});

    return (
        <p className="pre-wrap">
            {whyCode.join('')}
        </p>
    );
}

export default ReadMoreWhyCode;