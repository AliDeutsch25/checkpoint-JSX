

function Image(props) {
  return <img src={props.image} alt={props.name} style={{ width: '100%', borderRadius: '10px' }} />;
}

export default Image;
