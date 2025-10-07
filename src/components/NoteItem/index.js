import {NoteContainer, NoteTitle, NoteDescription} from './styledComponents'

const NoteItem = props => {
  const {noteDetails} = props
  const {title, note} = noteDetails
  return (
    <NoteContainer>
      <NoteTitle>{title}</NoteTitle>
      <NoteDescription>{note}</NoteDescription>
    </NoteContainer>
  )
}
export default NoteItem
