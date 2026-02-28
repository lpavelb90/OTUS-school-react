const DataViewer = (props) => {
  return (
    <div ref={props.ref} className="card">{props.data}</div>
  )
}

export default DataViewer