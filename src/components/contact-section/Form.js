import "../../i18n";
import {useTranslation} from 'react-i18next';

const Form = () =>{
    const {t} = useTranslation();
    const contact = t("contact", {returnObjects: true});

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        for(let  [key, value] of formData.entries()){
            console.log(key, value);
        }
    }

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>{contact.nameLabel}</label><br/>
                    <input name="fullName" type="text" placeholder={contact.nameField} required /><br/><br/>
                </div>
                <div>
                    <label>{contact.emailLabel}</label><br/>
                    <input name="email" type="email" placeholder={contact.emailField} required /><br/><br/>
                </div>
                <div>
                    <label>{contact.messageLabel}</label><br/>
                    <textarea name="message" placeholder={contact.messageField} required ></textarea><br/><br/>
                </div>
                <div>
                    <button type='submit' className="btn btn-primary">{contact.submit}</button>
                </div>
            </form>
        </div>
    );
};

export default Form;