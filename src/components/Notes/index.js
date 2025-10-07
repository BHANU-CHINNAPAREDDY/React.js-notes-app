import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import {
  NoNotesContainer,
  NoNotesHeading,
  NoNotesImage,
  NoNotesDescription,
  NotesContainer,
  NotesHeading,
  NotesInputContainer,
  TitleInput,
  NotesInput,
  AddButton,
  NotesListContainer,
} from './styledComponents'
import NoteItem from '../NoteItem'

const Notes = () => {
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [notesList, setNotesList] = useState([])
  const onChangeTitle = event => setTitle(event.target.value)
  const onChangeNote = event => setNote(event.target.value)
  const onAddNewNote = event => {
    event.preventDefault()
    setNotesList(prevState => [...prevState, {id: uuidv4(), title, note}])
    setTitle('')
    setNote('')
  }
  const renderNoNotesView = () => (
    <NoNotesContainer>
      <NoNotesImage
        src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
        alt="notes empty"
      />
      <NoNotesHeading>No Notes Yet</NoNotesHeading>
      <NoNotesDescription>Notes you add will appear here</NoNotesDescription>
    </NoNotesContainer>
  )

  return (
    <NotesContainer>
      <NotesHeading>Notes</NotesHeading>
      <NotesInputContainer onSubmit={onAddNewNote}>
        <TitleInput
          type="text"
          placeholder="Title"
          value={title}
          onChange={onChangeTitle}
        />
        <NotesInput
          rows="5"
          placeholder="Take a Note..."
          value={note}
          onChange={onChangeNote}
        />
        <AddButton type="submit">Add</AddButton>
      </NotesInputContainer>
      {notesList.length > 0 ? (
        <NotesListContainer>
          {notesList.map(eachNote => (
            <NoteItem key={eachNote.id} noteDetails={eachNote} />
          ))}
        </NotesListContainer>
      ) : (
        renderNoNotesView()
      )}
    </NotesContainer>
  )
}
export default Notes
