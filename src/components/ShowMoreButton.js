import {useState} from "react";
import "../i18n";
import {useTranslation} from 'react-i18next';

const ShowMoreButton = ({tldr}) =>{

    const {t} = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const button = t ("common.buttons.showMore", {returnObjects: true});
    const tldrId = `tldr-${tldr.head}`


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
                {isOpen ? button.less : button.more}

            </button>

            <div className={`collapse ${isOpen ? 'show' : ''}`} id={tldrId}>
                <p className="pre-wrap">
                    {Array.isArray(tldr.moreContent) ? tldr.moreContent.join('') : tldr.moreContent}
                </p>
            </div>

        </div>


    );
};

export default ShowMoreButton;