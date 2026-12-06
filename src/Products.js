import { motion } from "framer-motion";
import { fadeIn } from "./animation";
import flip from './assets/images/flip.gif';
import bennylearn from './assets/images/bennylearning.gif';
import bennystory from './assets/images/bennyStory.gif';

function Products() {
    return (
        <motion.div variants={fadeIn} initial="initial" animate="final">
            <div className="heroproducts">

            </div>      
            <h1>Goodies</h1>

            <div className="parallel">
                 <div className="framel">
      

                    <a href="https://www.amazon.com/dp/B0G2F4CZQ3" >

                        <img
                            src={flip}
                            alt="flip"
                        />
                    </a>
                </div>
                 <div className="framer">
                          <h1>Benedict Eggs</h1>
                    <p>Not a traditional cookbook. Just 100% Benedict inspiration. Modern interpretations of a brunch classic, broken down for the home cook.</p>
                    <a href="https://angelapbellor.github.io/Benedicts-Brand/" target="_blank" rel="noreferrer" >
                        <button>Learn more...
                        </button>
                    </a>
            
                    <a href="https://www.amazon.com/dp/B0G2F4CZQ3" >
            

                        <h3>Click here to buy</h3>
                    </a>
                </div>
            </div>
            <div className="parallel"> 
                <div className="framer">

                <img src={bennylearn}
                    alt="bennylearn"
                />    
                </div>  
               
                <div className="framel">
                     <h2>Benedict Egg Crash Course</h2>
                    <h1>Articulate Rise | Challenge 1</h1>

                    <p>Built in Articulate Rise 360, this bite-sized course shows home cooks how to pull off a 5-star brunch without breaking a sweat. In three simple phases, you’ll master a  foolproof hollandaise, nail the perfect poached egg, and plate up a restaurant-worthy Benny. It looks like haute cuisine, but with the right steps, it’s completely effortless.</p>
                    <a href="https://share.articulate.com/aZbj3wPozlTsDg_iOnuEd" target="_blank" rel="noreferrer" >
                    <button>Learn more...
                    </button>
                    </a>
                </div>

            
            </div>
            
            <div className="parallel">  
                <div className="framel"> 
                    <img src={bennystory}
                        alt="bennystory"
                    />

                
               
                </div>  
                <div className="framer">
                    <h2>Benedict Egg Crash Course</h2>
                    <h1>Articulate Storyline  | Challenge 2</h1>
                    <p>
                        Same recipe, new experience. Built in Articulate Storyline, this course ensures meticulous attention to detail so no critical step is overlooked. Again, three main phases, broken down into simple steps.
                    </p>

                    <a href="https://360.articulate.com/review/content/722b0753-f0aa-4be2-95d9-6fac445d3b6b/review" target="_blank" rel="noreferrer" >
                    <button>Learn more...
                    </button>
                     </a> 
                </div>



            </div>
           
        </motion.div>
    )
}

export default Products