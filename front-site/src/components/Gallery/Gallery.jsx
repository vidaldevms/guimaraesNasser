import './Gallery.css'

import Image1 from '../../assets/image1.png'
import Image2 from '../../assets/image2.png'
import Image3 from '../../assets/image3.png'
import Image4 from '../../assets/image4.png'
import Image5 from '../../assets/image5.png'
function Gallery (){
    return(
        <section className="gallery">
            <div className="gallery-container">
                <div className="gallery-item">
                    <img src={Image1} alt="Imagem 1" />
                </div>
                <div className="gallery-item">
                    <img src={Image2} alt="Imagem 1" />
                </div>
                <div className="gallery-item">
                    <img src={Image4} alt="Imagem 1" />
                </div>
                <div className="gallery-item">
                    <img src={Image3} alt="Imagem 1" />
                </div>
                <div className="gallery-item">
                    <img src={Image5} alt="Imagem 1" />
                </div>

            </div>
        </section>

    )
}
export default Gallery