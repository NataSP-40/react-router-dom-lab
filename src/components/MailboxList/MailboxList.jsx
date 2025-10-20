
import { Link } from 'react-router-dom';
import styles from './MailboxList.module.scss';

const MailboxList = (props) => { // MailboxList component
    // console.log("Mailboxlist props", props.mailboxes);

    return (
        <>
            <h2>Mailboxes</h2>
                <ul className={styles.mailboxGrid}>
                  {props.mailboxes.map((currentMailbox) => ( // mapping over mailboxes to create list items
                    <li key={currentMailbox._id} className={styles.mailBox}> 
                        <Link to={`/mailboxes/${currentMailbox._id}`} className={styles.cardLink}>
                        <span className={styles.boxNumber}></span>
                            {currentMailbox._id}
                        </Link>
                    </li>    
                    ))}
                </ul>
                {props.mailboxes.length === 0 && <p>No Mailboxes yet... </p>}
        </>
    )
}


export default MailboxList;