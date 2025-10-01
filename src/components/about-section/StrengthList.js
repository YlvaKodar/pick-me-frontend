import "../../i18n";
import {useTranslation} from 'react-i18next';

function StrengthList(){

    const {t} = useTranslation();
    const strength = t ("strengthList", {returnObjects: true});

    return (
        <div>
            <ul className="list-unstyled">
                {Object.entries(strength).map(([key,value]) => (
                    <li className="interactive-list-item" key={key}>
                        <div className="strength-header subheading">
                            {value.head}
                        </div>
                        <div className="strength-content pre-wrap">
                            {(value.content).join('')}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default StrengthList;