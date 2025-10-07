import "../../i18n";
import {useTranslation} from 'react-i18next';
import {useState} from "react";

const Form = () =>{
    const {t} = useTranslation();
    const contact = t("contact", {returnObjects: true});
    const [result, setResult] = useState({message:"", type: ""});
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);

        for(let  [key, value] of formData.entries()){
            console.log(key, value);
        }
        const message = {
            name: formData.get('fullName'),
            email: formData.get('email'),
            message: formData.get('message')
        };

        setResult({message: "", type: ""});
        setIsLoading(true);


        try {
            const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';
            const ENDPOINT = process.env.MESSAGE_ENDPOINT || '/api/message';

            const response = await fetch(`${API_URL}${ENDPOINT}`, {
                method: 'POST',
                body: JSON.stringify(message),
                headers: {'Content-Type': 'application/json'},
            });

            if (response.ok) {
                console.log("SKA HA GÅTT BRA");
                setResult({message:"SKA HA GÅTT BRA", type: "success"});
                form.reset();
            }else {
                const responseMessage = await response.json();
                console.log(responseMessage);
                setResult({message:responseMessage, type: "error"});
            }

        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    }

    return(
        <div>
            <form onSubmit={handleSubmit}>
                {result.message && (
                    <div className={`alert alert-${result.type === 'success' ? 'success' : 'danger'}`}>
                        {result.message}
                    </div>
                )}
                <div>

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

                    <button type='submit' className="btn btn-primary"
                            disabled={isLoading}>{contact.submit}</button>
                </div>
            </form>
        </div>
    );
};

export default Form;