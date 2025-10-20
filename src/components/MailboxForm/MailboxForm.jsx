import { useNavigate } from 'react-router';
import { useState } from 'react';
import styles from './MailboxForm.module.scss';


const NewMailbox = { _id: null, boxSize: "", boxOwner: ""}; // initial state for the form

const MailboxForm = (props) => { // MailboxForm component
    const [formData, setFormData] = useState(NewMailbox); // useState to manage local form data

    const navigate = useNavigate(); // useNavigate to allow navigation programmatically

    const handleSubmit = (event) => { // handle form submission
        event.preventDefault();
        props.addBox(formData); // call addBox function passed via props
        setFormData(NewMailbox); // reset form data to initial state
        navigate('/mailboxes'); // navigate to the mailbox list page
    };

    const handleChange = ({ target }) => { // handle changes in form inputs
        setFormData({ ...formData, [target.name] : target.value });
    };

    return (
        <main className={styles.formContainer}>
            <h2>New Mailbox</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
                <label htmlFor="name">Boxholder Name:</label>
                <input
                key={formData._id}
                type='text'
                id='name'
                name='boxOwner'
                value={formData.boxOwner}
                onChange={handleChange}
                />
                <label htmlFor="size">Box Size:</label>
                <select id="size" name="boxSize" value={formData.boxSize} onChange={handleChange}>
                    <option value="">--Select size--</option>
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                </select>
                <button type="submit">Create Mailbox</button>
            </form>
        </main>
    )
};

export default MailboxForm;