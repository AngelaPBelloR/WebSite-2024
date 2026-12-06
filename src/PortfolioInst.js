import { motion } from "framer-motion";
import { fadeIn } from "./animation";
import bennylearn from './assets/images/bennylearning.gif';
import bennystory from './assets/images/bennyStory.gif';
import levelup from './assets/images/levelup.gif';
import color1 from './assets/images/color1.jpg'
import type1 from './assets/images/type1.jpg'
import sampletype from './assets/images/sampletype.jpg'
import visual1 from './assets/images/visual1.jpg'
import visual2 from './assets/images/visual2.jpg'
import cardgallery1 from './assets/images/cardgallery1.png'
import cardgallery2 from './assets/images/cardgallery2.png'
import cardgallery3 from './assets/images/cardgallery3.png'
import scenariocoffe1 from './assets/images/scenariocoffe1.png'
import scenariocoffe2 from './assets/images/scenariocoffe2.png'
import assess1 from './assets/images/assess1.png'
import assess2 from './assets/images/assess2.png'
import assess3 from './assets/images/assess3.png'
import Carousel from "./Carousel";


const styleGuideImages = [
    { src: color1, alt: "color1" },
    { src: type1, alt: "type1" },
    { src: sampletype, alt: "sampletype" },
    { src: visual1, alt: "visual1" },
    { src: visual2, alt: "visual2" },
];

const gallery = [
    { src: cardgallery1, alt: "cardgallery1" },
    { src: cardgallery2, alt: "cardgallery2" },
    { src: cardgallery3, alt: "cardgallery3" },
]


const scenariocoffe = [
    { src: scenariocoffe1, alt: "scenariocoffe1" },
    { src: scenariocoffe2, alt: "scenariocoffe2" },
]


const learnerassessment1 = [
    { src: assess1, alt: "assess1" },
    { src: assess2, alt: "assess2" },
    { src: assess3, alt: "assess3" },
]


function PortfolioInst() {
    return (
        <motion.div variants={fadeIn} initial="initial" animate="final">
            <div className="framer">
                <h2>Benedict Egg Crash Course</h2>
                <h1>Articulate Rise | Challenge 1</h1>

                <p>Built in Articulate Rise 360, this bite-sized course shows home cooks how to pull off a 5-star brunch without breaking a sweat. In three simple phases, you’ll master a  foolproof hollandaise, nail the perfect poached egg, and plate up a restaurant-worthy Benny. It looks like haute cuisine, but with the right steps, it’s completely effortless.</p>
                <img src={bennylearn}
                    alt="bennylearn"
                />
            </div>

            <a href="https://share.articulate.com/aZbj3wPozlTsDg_iOnuEd" target="_blank" rel="noreferrer" >
                <button>Learn more...
                </button>
            </a>

            <div className="framer">
                <h2>Benedict Egg Crash Course</h2>
                <h1>Articulate Storyline  | Challenge 2</h1>
                <p>
                    Same recipe, new experience. Built in Articulate Storyline, this course ensures meticulous attention to detail so no critical step is overlooked. Again, three main phases, broken down into simple steps.
                </p>

                <img src={bennystory}
                    alt="bennystory"
                />
            </div>

            <a href="https://360.articulate.com/review/content/722b0753-f0aa-4be2-95d9-6fac445d3b6b/review" target="_blank" rel="noreferrer" >
                <button>Learn more...
                </button>
            </a>



            <div className="framer">
                <h2>Level Up Your Speech</h2>
                <h1>Articulate Rise | Prototype</h1>

                <h2>Style Guide</h2>

                <Carousel images={styleGuideImages} />

            </div>

            <div className="framer">

                <h1>eLearning Prototype MultimediaScenario</h1>

                <h2>English Vowel and Diphthong Discovery Gallery</h2>
                <p>
                    Built a Rise 360 Discovery Gallery that structures diphthong instruction around place of production, illustrative word examples, and contextual usage. Each sound includes an interactive exploration card providing articulatory explanations and complete sample sentences to reinforce comprehension.
                </p>

                <Carousel images={gallery} />

            </div>

            <div className="framer">

                <h1>eLearning Prototype MultimediaScenario</h1>

                <h2>Ordering at a Busy Specialty Coffee & Pastry Shop</h2>
                <p>
                    I created this scenario to show how even a slight change in pronunciation can completely change what a word means.
                </p>

                <Carousel images={scenariocoffe} />

            </div>

            <div className="framer">

                <h1>eLearning Prototype </h1>

                <h2>Learner Assessment</h2>
                <p>
                    I created a multi-format assessment with multiple-choice, matching, and branching scenario questions.

                </p>

                <Carousel images={learnerassessment1} />

            </div>
            <div className="framer">

                <h1>eLearning Multimedia</h1>

                <h2>Explanatory Video</h2>
                <p>
                    I developed a multimedia explainer video to present the IPA chart, using visual and audio cues to reduce cognitive load as learners map phonetic symbols to speech sounds.

                </p>

                <iframe src="https://www.youtube.com/embed/TFYowAOImGA?rel=0"
                    title="Explanatory Video"
                    style={{ width: "50em", height: '30em' }}></iframe>
            </div>


            <div className="framer">
                <h2>Articulate Rise | Prototype</h2>

                <img src={levelup}
                    alt="levelup"
                />
                <p>
                    Designed for adult ESL learners, this prototype offers a foundational overview of English phonetics. By combining active listening with a breakdown of how the vocal organs produce sound, the project builds pronunciation awareness to help learners sharpen their diction.

                </p>

                <a href="https://share.articulate.com/8-Ll95SVZj79t_nRLCRtE" target="_blank" rel="noreferrer" >
                    <button>Learn more...
                    </button>
                </a>
            </div>
        </motion.div>
    )
}

export default PortfolioInst;