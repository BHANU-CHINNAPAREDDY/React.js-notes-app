import styled from 'styled-components'

export const NoteContainer = styled.li`
  width: 100%;
  padding: 20px 10px;
  font-size: 'Roboto';
  display: flex;
  flex-direction: column;
  row-gap: 15px;
  border: 2px solid #aab8c8;
  border-radius: 8px;
  @media (min-width: 768px) {
    width: 250px;
  }
`
export const NoteTitle = styled.h1`
  font-size: 18px;
  color: #1e293b;
  margin: 0px;
  @media (min-width: 768px) {
    font-size: 20px;
  }
`
export const NoteDescription = styled.p`
  font-size: 16px;
  color: #334155;
  margin: 0px;
  line-height: 1.5;
  @media (min-width: 768px) {
    font-size: 18px;
  }
`
