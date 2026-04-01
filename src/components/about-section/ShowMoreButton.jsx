import {useState} from "react";
import "../../i18n";
import {useTranslation} from 'react-i18next';

const ShowMoreButton = ({tldrId, tldrContent}) =>{

    const {t} = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const buttonText = t ("common.buttons.showMore", {returnObjects: true});

    return (
        <div>
            <button className="btn btn-outline-primary btn-sm mb-3" type="button"
                    onClick={(e) => {
                        e.preventDefault();
                        setIsOpen(!isOpen)
                    }}
                    aria-expanded={isOpen}
                    aria-controls={tldrId}
            >
                <i className="fas fa-chevron-right"></i>
                {isOpen ? buttonText.less : buttonText.more}

            </button>

            <div className={`collapse ${isOpen ? 'show' : ''}`} id={tldrId}>
                {tldrContent}
            </div>

        </div>


    );
};

export default ShowMoreButton;