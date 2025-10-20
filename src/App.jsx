import { Route, Routes } from 'react-router-dom';
import { useState } from 'react';
import NavBar from './components/NavBar/NavBar.jsx';
import MailboxList from './components/MailboxList/MailboxList.jsx';
import MailboxForm from './components/MailboxForm/MailboxForm.jsx';
import MailboxDetails from './components/MailboxDetails/MailboxDetails.jsx';
import LetterForm from './components/LetterForm/LetterForm.jsx';
import styles from './App.module.scss';

const App = () => {
  const [mailboxes, setMailboxes] = useState([]); // initial empty array of mailboxes
  const [letters, setLetters] = useState([]);

  const addBox = (newMailboxData) => { // function to add a new mailbox
    newMailboxData._id = mailboxes.length + 1; // giving the unique Id to box
    // console.log("mailbox created:", newMailboxData);
    setMailboxes([...mailboxes, newMailboxData]); // updating the mailboxes state with the new mailbox
    
  }

  const addLetter = (newLetterData) => { // function to add a new letter
    const nextId = letters.length + 1 // calculating the next unique Id for letter
    newLetterData._id = nextId; // giving the unique Id to letter
    setLetters([...letters, newLetterData]);
    // console.log("letter created:", newLetterData);
  }

  return (
    <>
      <h1>Post Office</h1>

      <NavBar />
      <Routes>
        <Route path='/' element={<h2>Post Office</h2>} />
        <Route path='/mailboxes' element={<MailboxList mailboxes={mailboxes} />} />
        <Route path='/new-mailbox/new' element={<MailboxForm addBox={addBox} />} />
        <Route path='/new-letter/new' element={<LetterForm addLetter={addLetter} mailboxes={mailboxes} />} />
        <Route path='/mailboxes/:mailboxId' element={<MailboxDetails mailboxes={mailboxes} letters={letters} />} />
      </Routes>
      <h3 className={styles.welcomeMessage}>Welcome to your online Post Office! </h3> 
  </>
  )

};

export default App;