import about from './assets/images/ab_about.jpg';
import experience from './assets/images/about_af.gif';
import paint from './assets/images/paint.gif';
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import { fadeIn } from "./animation";




function About() {
    return (
        <>  <motion.div variants={fadeIn} initial="initial" animate="final">
          
           
            <div className='hero'>
                
            </div>
               
           



           
               
                <div className="framer">

                    <h1>About</h1>
                    <p>
                       I'm visual designer professional passionate about human development and learning. I'm motivated to drive meaningful results by facilitating learning process and creating learner centered experiences. 
                    </p>
                </div>
                


          
                <div className="framel">

                    <h1>Experience</h1>

                    <p>
                   I specialize in t strong foundation in digital product design, front-end development, and data storytelling, I transform complex concepts into intuitive visual structures, interactive media, and accessible learning pathways. My work is grounded in the belief that effective learning design requires both compelling visual communication and research-backed educational frameworks.
                    </p>
                </div>
                <div className="framer">
                    <img src={experience}
                        alt="exp"
                    />
                </div>
        
                   <div className="framer">
                <h1>Gallery</h1>
                   
                   
             
                </div>


                <div className="framel">

                <p>Alongside design and web development, I love painting in oil on canvas. For several years,  I've learned art techniques and styles. My approach is realistic, illustrative, and colorfully displayed.</p>
                    
                    
                    <img
                        src={paint}
                        alt="paint"
                    />
                    
             
                </div>
              

             
            
            </motion.div> 
        </>
    )
}

export default About