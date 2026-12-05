import { useState } from "react";

// Horizontal image carousel with back / forward buttons.
// images: [{ src, alt }]
function Carousel({ images }) {
    const [index, setIndex] = useState(0);
    const last = images.length - 1;

    const prev = () => setIndex((i) => (i === 0 ? last : i - 1));
    const next = () => setIndex((i) => (i === last ? 0 : i + 1));

    return (
        <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Image gallery">
            <div className="carousel-viewport">
                <div
                    className="carousel-track"
                    style={{ transform: `translateX(-${index * 100}%)` }}
                >
                    {images.map((img, i) => (
                        <div
                            className="carousel-slide"
                            key={img.alt}
                            role="group"
                            aria-roledescription="slide"
                            aria-label={`${i + 1} of ${images.length}`}
                            aria-hidden={i !== index}
                        >
                            <img src={img.src} alt={img.alt} />
                        </div>
                    ))}
                </div>
            </div>

            <div className="carousel-controls">
                <button type="button" onClick={prev} aria-label="Previous image">
                    &#8592; Back
                </button>
                <div className="carousel-dots">
                    {images.map((img, i) => (
                        <button
                            type="button"
                            key={img.alt}
                            className={i === index ? "carousel-dot active" : "carousel-dot"}
                            onClick={() => setIndex(i)}
                            aria-label={`Go to image ${i + 1}`}
                            aria-current={i === index}
                        />
                    ))}
                </div>
                <button type="button" onClick={next} aria-label="Next image">
                    Next &#8594;
                </button>
            </div>
        </div>
    );
}

export default Carousel;
