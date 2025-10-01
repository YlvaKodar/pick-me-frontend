import "../../i18n";
import {useTranslation} from 'react-i18next';
import SubNavbar from "./SubNavbar";
import NavItem from "./NavItem";
import {useState, useEffect} from "react";

const Navbar = () =>{

    const {t} = useTranslation();
    const navList = t ("navigation.navbar", {returnObjects: true});
    const [activeSection, setActiveSection] = useState('hello');

    useEffect(() => {
        const handleScroll = () => {

            const sections = document.querySelectorAll('section[id]');
            const scrollPosition = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.clientHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    setActiveSection(section.getAttribute('id'));
                    setActiveSection(sectionId);
                }
            });
        };

        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    return (
        <div className="collapse navbar-collapse" id="navbarResponsive">
            <ul className="navbar-nav">
                {navList.map((navItem) => (
                    navItem.hasSubList
                        ? <SubNavbar key={navItem.id} navItem={navItem} activeSection={activeSection}/>
                        : <NavItem key={navItem.id} navItem={navItem} activeSection={activeSection}/>
                ))}
            </ul>
        </div>
    );
};

export default Navbar;