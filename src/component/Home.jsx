import { NavLink } from "react-router-dom";

function Home() {
  return (
    <>
    {/* <div className="home">
      <h2>Welcome to Burna Farm</h2>
      <p>We sell the best products for the cheapest prices</p>
    </div> */}
    <div className="slide">
              <h4>Raising Rare, Grassfed and Gourmet</h4>
                <h1>PASTURED BREEDS</h1>
                <h3>We Have The Best Breeds Of Pigs</h3>
                <button>DISCOVER OUR BREEDS</button>
    </div>
    <div className="know">
      <h1>About Our Lovely Pigs</h1>
      <h2>Our pigs are playful, smart, and full of personality! We care deeply for them, providing a healthy environment, good food, and lots of <br /> mud to roll in.</h2>
    </div>

    <div className="gallery app-container">
      <h1>Pig Gallery</h1>
      <figure>
        <img src="dirtypig.jpg" alt="Pig playing in mud" />
        <figcaption>Playful pig enjoying the mud</figcaption>
      </figure>
      <figure>
        <img src="facepig.jpg" alt="Close up of pig face" />
        <figcaption>Curious face</figcaption>
      </figure>
      <figure>
        <img src="pigrelax.jpg" alt="Pig relaxing on straw" />
        <figcaption>Relaxing after a meal</figcaption>
      </figure>

    </div>


    
    </>
  )
}
export default Home;