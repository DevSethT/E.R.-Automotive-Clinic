import './Gallery.css';
import Header from '../../Componates/Header/Header';
import Footer from '../../Componates/Footer/Footer';
import gallery from '../../Utils/Gallery';

function Gallery() {
  return (
    <div className="gallery">
      <Header />
      <main>
        <section className="gallery__hero">
          <p className="gallery__eyebrow">E.R. Automotive Clinic</p>
          <h1>Our Gallery</h1>
          <p>Take a look around the shop and see what we do.</p>
        </section>
        <section className="gallery__section" aria-labelledby="gallery-title">
          <p className="gallery__eyebrow">A look inside</p>
          <h2 id="gallery-title">Life at the clinic</h2>
          <p className="gallery__intro">Photos coming soon. Here are a few examples of what we'll share.</p>
          <div className="gallery__grid">
            {gallery.map((item) => (
              <figure className="gallery__card" key={item.id}>
                {item.photo ? (
                  <img className="gallery__photo" src={item.photo} alt={item.alt} />
                ) : (
                  <div className="gallery__placeholder">
                    <img src={item.placeholder} alt="" />
                    <span>Photo coming soon</span>
                  </div>
                )}
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Gallery;
