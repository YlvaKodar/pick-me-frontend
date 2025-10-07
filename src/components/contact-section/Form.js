import "../../i18n";
import {useTranslation} from 'react-i18next';
import {useState} from "react";
import {formUtils} from "../../utils/formUtils";

const Form = () =>{
    const {t} = useTranslation();
    const [result, setResult] = useState({message:"", type: ""});
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);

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
                setResult({message: t(formUtils.successMessage), type: "success"});
                form.reset();
            }else {
                const responseMessage = await response.json();
                console.log(responseMessage);
                setResult({message: t(formUtils.errorMessage), type: "error"});
            }

        } catch (error) {
            console.log(error);
            setResult({message: t(formUtils.errorMessage), type: "error"});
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
                    <label>{t(formUtils.name.nameLabel)}</label><br/>
                    <input name="fullName" type="text"
                           placeholder={formUtils.name.nameField}
                           pattern={formUtils.name.namePattern}
                           title={t(formUtils.name.nameTitle)}
                           required /><br/><br/>
                    </div>
                <div>
                    <label>{t(formUtils.email.emailLabel)}</label><br/>
                    <input name="email" type="email"
                           placeholder={formUtils.email.emailField}
                           pattern={formUtils.email.emailPattern}
                           title={t(formUtils.email.emailTitle)}
                           required /><br/><br/>
                    </div>
                <div>
                    <label>{t(formUtils.message.messageLabel)}</label><br/>
                    <textarea name="message"
                              placeholder={formUtils.message.messageField}
                              title={formUtils.message.messageTitle}
                              required ></textarea><br/><br/>
                    </div>

                    <button type='submit' className="btn btn-primary"
                            disabled={isLoading}>{isLoading ? t("contact.sending") : t("contact.submit")}</button>
                </div>
            </form>
        </div>
    );
};

export default Form;