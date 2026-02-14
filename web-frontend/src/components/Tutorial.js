import { useNavigate } from 'react-router-dom'
import Button from './Button.js'

import './tutorial.css'

export default function Tutorial(props) {
  const navigate = useNavigate()

  return (
    <article id="tutorial" key={props.customKey}>
      <img
        alt="Tutorial preview"
        src={
          props.media?.length
            ? props.media
            : 'https://www.cams-it.com/wp-content/uploads/2015/05/default-placeholder-300x200.png'
        }
      ></img>
      <div id="info">
        <div id="preview">
          <h3>{props.title}</h3>
          <div id="overview">
            <p id="author-and-view-count">
              @{props.author} · Dilihat {props.views.toLocaleString('id')} kali
            </p>
            {props.description?.length ? (
              <p id="description">{props.description}</p>
            ) : null}
          </div>
        </div>
        <Button onClick={() => navigate(`/tutorial/${props.id}`)}>Lihat</Button>
      </div>
    </article>
  )
}
