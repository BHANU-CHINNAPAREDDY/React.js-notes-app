import styled from 'styled-components'

export const NoNotesContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  row-gap: 20px;
  font-family: 'Roboto';
  padding: 10px;
`
export const NoNotesImage = styled.img`
  width: 100px;
  @media (min-width: 768px) {
    width: 150px;
  }
`
export const NoNotesHeading = styled.h1`
  font-size: 20px;
  color: #1e293b;
  margin: 0px;
  @media (min-width: 768px) {
    font-size: 25px;
  }
`
export const NoNotesDescription = styled.p`
  font-size: 16px;
  font-weight: 500;
  color: #475569;
  margin: 0px;
  @media (min-width: 768px) {
    font-size: 20px;
  }
`
export const NotesContainer = styled.div`
  display: flex;
  flex-direction: column;
  row-gap: 30px;
  padding: 30px 10px;
`
export const NotesHeading = styled.h1`
  font-size: 26px;
  font-family: 'Bree Serif';
  margin: 0px;
  color: #4c63b6;
  text-align: center;
  @media (min-width: 768px) {
    font-size: 30px;
  }
`
export const NotesInputContainer = styled.form`
  width: 90%;
  box-shadow: 0px 4px 16px 0px #aab8c8;
  margin: auto;
  padding: 20px 10px;
  display: flex;
  flex-direction: column;
  row-gap: 10px;
  border-radius: 10px;
  @media (min-width: 768px) {
    width: 80%;
  }
`
export const TitleInput = styled.input`
  font-family: 'Roboto';
  outline: none;
  border: none;
  background-color: transparent;
  color: #475569;
  padding: 10px;
  font-size: 14px;
  font-weight: bold;
  @media (min-width: 768px) {
    font-size: 20px;
  }
`
export const NotesInput = styled.textarea`
  font-family: 'Roboto';
  outline: none;
  border: none;
  background-color: transparent;
  color: #475569;
  padding: 10px;
  font-size: 16px;
  @media (min-width: 768px) {
    font-size: 16px;
  }
`
export const AddButton = styled.button`
  font-family: 'Roboto';
  outline: none;
  border: none;
  background-color: #4c63b6;
  color: #ffffff;
  font-size: 16px;
  align-self: flex-end;
  border-radius: 8px;
  padding: 10px 20px;
  cursor: pointer;
  @media (min-width: 768px) {
    font-size: 20px;
  }
`
export const NotesListContainer = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  row-gap: 10px;
  list-style-type: none;
  padding: 10px;
  @media (min-width: 768px) {
    width: 80%;
    margin: auto;
    flex-direction: row;
    column-gap: 10px;
    flex-wrap: wrap;
  }
`
