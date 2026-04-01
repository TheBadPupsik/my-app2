import './Card.css';

const Info = [
  { id: 1, url: 'PavelDurov.jpg', name: 'Pavel Durov' },
  { id: 2, url: 'Ghost.jpg', name: 'Simon "Ghost" Riley' },
  { id: 3, url: 'AiesecClark.jpg', name: 'Aiesec Clark' },
  { id: 4, url: 'Leon.jpg', name: 'Leon Kennedy' },
]

function CardItem(props) {
  return (
    <div className='CardOverlay'>
      <img src={props.item.url}></img>
      <h3>{props.item.name}</h3>
    </div>
  );
}

export function CardShow() {
  return (
    <div className='CardGrid'>
      {Info.map(Information => (
        <CardItem key={Information.id} item={Information} />
      ))}
    </div>
  );
}
