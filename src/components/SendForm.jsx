import { useState } from 'react'
import DataViewer from "./DataViewer"
import SendButton from "./SendButton"

const SendForm = () => {
  const [data, setData] = useState('Click the button to see data!')

  const sendButtonClick = () => {
    fetch('https://catfact.ninja/facts')
     .then(response => { 
        return response.json()
     })
     .then(json => { 
        setData(JSON.stringify(json, null, 2))
    })
     .catch(error => console.error('Error fetching data:', error))
  }

  return (
    <form>
        <SendButton text="Request data" sendButtonClick={sendButtonClick} />
        <DataViewer data={data} />
    </form>
  )
}

export default SendForm