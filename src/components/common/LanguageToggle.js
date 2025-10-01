import "../../i18n";
import {useTranslation} from "react-i18next";


function LanguageToggle(){

    const {t, i18n} = useTranslation();

    const toggleLanguage =() => {
        const newLang = i18n.language === 'sv' ? 'en' : 'sv';
        i18n.changeLanguage(newLang);
    }

    return <div className="language-toggle-container d-block">
        <button className="language-toggle" id="languageToggle" onClick={toggleLanguage}>
            <span>{t("common.buttons.langTog")}</span>
        </button>
    </div>
}

export default LanguageToggle;