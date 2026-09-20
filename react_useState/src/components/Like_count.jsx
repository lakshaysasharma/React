import { useState } from "react"
import './Like_count.css';

const Like_count = () => {

    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(0);

    const handleClick = () => {
        setLikeCount(liked ? likeCount-1 : likeCount+1)
        setLiked(!liked)
    }
  return (
    <div>
        <button onClick={handleClick}> {liked ? "❤️" : "🤍"} {likeCount} </button>
    </div>
  )
}

export default Like_count
