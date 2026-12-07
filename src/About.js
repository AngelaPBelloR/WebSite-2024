import experience from './assets/images/about_af.gif';
import paint from './assets/images/paint.gif';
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
                    I am a visual designer and educator transitioning into learning experience design (LXD). With a background spanning fine arts, UI/UX prototyping, motion graphics, and front-end tools, I focus on bridging creative communication with cognitive learning science to build intuitive, accessible educational environments. My work is anchored in real-world educational equity. Serving as Coordinator of Special Projects and an ESL tutor at Triton College showed me firsthand the barriers diverse, non-traditional adult learners face when navigating complex instructional materials. I believe effective learning design is an ethical responsibility: reducing cognitive friction, eliminating structural hurdles, and empowering learners to reach their potential.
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

                <p>Alongside visual and instructional design, I love painting in oil on canvas. For several years,  I've learned art techniques and styles. My approach is realistic, illustrative, and colorfully displayed.</p>
                    
                    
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