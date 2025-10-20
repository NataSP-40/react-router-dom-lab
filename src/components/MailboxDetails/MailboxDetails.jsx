import { useParams } from "react-router-dom";
import styles from './MailboxDetails.module.scss';

const MailboxDetails = ({ mailboxes, letters }) => { // MailboxDetails component
    // console.log(mailboxes);

    const { mailboxId } = useParams(); // useParams to extract mailboxId from the URL

    const selectedMailbox = mailboxes.find((box) => { // find the mailbox that matches the mailboxId from the URL
        return String(box._id) === mailboxId; // converting to string for accurate comparison
     })
    //  console.log(selectedMailbox);

     const selectedLetters = letters.filter((letter) => { // filter letters that belong to the selected mailbox
        // return letter.mailboxId === Number(mailboxId) OR
        return String(letter.mailboxId) === mailboxId; // converting to string
     });

    return (
        <>
        <main className={styles.detailsPage}>
            <h2 className={styles.title}>Mailbox Details</h2>
            {selectedMailbox ? ( // check if selectedMailbox exists
                <div className={styles.detailsCard}>
                    <dl>                    
                        <dt>Mailbox Id</dt>
                        <dd>{selectedMailbox._id}</dd>
                        <dt>Boxholder</dt>
                        <dd>{selectedMailbox.boxOwner}</dd>
                        <dt>Box Size</dt>
                        <dd>{selectedMailbox.boxSize}</dd>
                    </dl>                    
                </div>
                ) : ( // if not found, display a message
                    <p>Mailbox not found</p>
                )}
                {selectedLetters.length > 0 ? ( // check if there are letters for the selected mailbox
                    <ul className={styles.letterList}>
                        {selectedLetters.map((letter) => (
                        <li key={letter._id} className={styles.letterItem}>
                            <p><strong>To:</strong> {letter.recipient}</p>
                            <p className={styles.message}>{letter.message}</p>
                        </li>
                        ))}
                    </ul>
                    ) : ( // if no letters, display a message
                    <p>No letters yet for this mailbox.</p>
                    )}
        </main>

        </>
    )

}

export default MailboxDetails;