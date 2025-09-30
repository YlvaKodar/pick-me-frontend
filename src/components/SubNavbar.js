import "../i18n";
import {useTranslation} from 'react-i18next';

function SubNavbar() {

    const {t} = useTranslation();
    const subNavList= t ("navigation.subNavbar", {returnObjects: true});

    return (
        <div className="collapse" id="aboutSubmenu">
            <ul className="list-unstyled">
                {subNavList.map((id, item) => (
                    <li key={id}>
                        <a className="nav-link sub-nav-link" href={`#${id}`}>
                            {item}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default SubNavbar;