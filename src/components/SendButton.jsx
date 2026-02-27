
const SendButton = (props) => {
  return (
    <button type="button" onClick={props.sendButtonClick}>{props.text}</button>
  )
}

export default SendButton