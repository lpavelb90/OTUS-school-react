import DataViewer from "./DataViewer"
import SendButton from "./SendButton"
import { useSelector, useDispatch } from 'react-redux'
import { setApiResponse } from '../store/apiResponseSlice'
import { useRef, useState } from "react"

const SendForm = () => {
  const [defaultDataText, setDefaultDataText] = useState("Click the button to see data!")
  const dvRef = useRef(null)
  const dispatch = useDispatch()
  const apiResponse = useSelector(state => state.apiResponse.data)

  const sendButtonClick = () => {
    setDefaultDataText(null)

    if (apiResponse) {
      return false
    }

    fetch('https://catfact.ninja/facts')
    .then(response => { 
        return response.json()
    })
    .then(json => { 
        dispatch(setApiResponse(JSON.stringify(json, null, 2)))
     })
     .catch(error => console.error('Error fetching data:', error))
  }

  return (
    <form>
        <SendButton text="Request data" sendButtonClick={sendButtonClick} />
        <DataViewer ref={dvRef} data={defaultDataText || apiResponse} />
    </form>
  )
}

export default SendForm