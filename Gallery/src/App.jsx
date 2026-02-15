import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
  fetch("https://week-6-api.vercel.app/api/images")
  .then((res) => res.json())
  .then((data) => setImages(data));
}, []);

const currentImage = images[currentIndex];

const goLeft = () => {
  setCurrentIndex((prev) =>
  prev === 0 ? images.length - 1 : prev - 1
);
};

const goRight = () => {
  setCurrentIndex((prev) =>
  prev === images.length - 1 ? 0 : prev + 1
  );
};

return (
  <div
  className="app"
  style={{
  backgroundImage: `url(${currentImage?.url})`,
}}
>
<div className="overlay">
<h1>Frog Image Gallery 🐸</h1>
<div className="thumbnail-bar">
{images.map((img, index) => (
<img
  key={img.id}
  src={img.url}
  alt={img.alt}
  className={`thumb ${
    index === currentIndex ? "active" : ""
}`}
  onClick={() => setCurrentIndex(index)}
/>
  ))}
</div>
<button className="arrow left" onClick={goLeft}>
❮
</button>

<button className="arrow right" onClick={goRight}>
❯
</button>

  </div>
</div>
);
}

export default App;
