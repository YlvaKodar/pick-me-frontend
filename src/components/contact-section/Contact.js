import "../../i18n";
import {useTranslation} from 'react-i18next';
import Form from "./Form";


const Contact = () =>{

    const {t} = useTranslation();
    const contact = t("contact", {returnObjects: true});


    return (
        <section className="resume-section" id="contact">
            <div className="resume-section-content">
                <h2 className="mb-5">{contact.title}</h2>
                <div className="d-flex flex-column flex-md-row justify-content-between mb-5">
                    <div className="flex-grow-1">
                        <h3 className="mb-0">{contact.head}</h3>
                        <div className="mt-3">

                       <Form/>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
