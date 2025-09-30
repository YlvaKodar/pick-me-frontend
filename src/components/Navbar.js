import "../i18n";
import {useTranslation} from 'react-i18next';
import SubNavbar from "./SubNavbar";
import NavItem from "./NavItem";

const Navbar = () =>{

    const {t} = useTranslation();
    const navList= t ("navigation.navbar", {returnObjects: true});

    return (
        <div className="collapse navbar-collapse" id="navbarResponsive">
            <ul className="navbar-nav">
                {navList.map((navItem) => (
                    navItem.hasSubList ? <SubNavbar key={navItem.id} navItem={navItem}/> : <NavItem key={navItem.id} navItem={navItem}/>
                ))}
            </ul>
        </div>
    );
};

export default Navbar;