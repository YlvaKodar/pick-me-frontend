import "../../i18n";
import {useTranslation} from "react-i18next";

const FloatingButton = () => {
    const {t} = useTranslation();
    const buttonText = t("common.buttons.floatingApp", {returnObjects: true});

    return (
        <a href="https://ylvakodar.github.io/LookWhosTalking/"
           target="_blank" rel="noreferrer"
           className="floating-app-btn"
           title="Prova min webbapp Look Who's Talking">
            <i className="fas fa-play me-2"></i>
            <span className="floating-btn-text">{buttonText}</span>
        </a>
    );
};

export default FloatingButton;