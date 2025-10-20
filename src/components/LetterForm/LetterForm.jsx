import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../MailboxForm/MailboxForm.module.scss'; // Re-using styles


  const newLetter = { // starting with a clear initial state for the form
      mailboxId: 0,
      recipient: '',
      message: '',
    }

const LetterForm = (props) => {
    const [formData, setFormData] = useState(newLetter); // useState to manage local form data

    const navigate = useNavigate();// useNavigate to allows navigation programmatically

    const handleChange = (event) => { // handle changes in form inputs
        const { name, value } = event.target; // destructuring to get name and value
        setFormData(prev => ({ ...prev, [name]: value })); // updating formData state
    }

    const handleSubmit = (event) => { // handle form submission
        event.preventDefault(); // prevent default form submission behavior
        props.addLetter(formData); // call addLetter function passed via props
        setFormData(newLetter); // reset form data to initial state
        navigate(`/mailboxes/${formData.mailboxId}`);// navigate to the mailbox details page of the selected mailbox
    }

    return (
        <main className={styles.formContainer}>
            <h2>New Letter</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
                <label htmlFor="mailbox">Select a Mailbox:</label>
                <select id="mailbox" name="mailboxId" value={formData.mailboxId} onChange={handleChange}>
                    <option value=''>Select Mailbox</option>
                    {props.mailboxes.map(m => ( // Mapping through mailboxes to create options
                        <option key={m._id} value={m._id}> 
                            {m._id} - {m.boxOwner} 
                        </option>
                    ))}
                </select>

                <label htmlFor="recipient">Recipient:</label>
                <select
                    id="recipient"
                    name="recipient"
                    value={formData.recipient}
                    onChange={handleChange}
                >
                    <option value="">-- Select a Recipient --</option>
                    {props.mailboxes.map(m => <option key={m._id} value={m.boxOwner}>{m.boxOwner}</option>)}
                </select>

                <label htmlFor="message">Write your letter:</label>
                <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your text"
                />

                <button type="submit">Send</button>
            </form>
        </main>
    )
}

export default LetterForm;