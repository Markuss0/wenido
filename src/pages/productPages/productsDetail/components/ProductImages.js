import React from "react";

import Carousel from 'react-bootstrap/Carousel';
import 'bootstrap/dist/css/bootstrap.min.css';

import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'


const ProductImages = ({ product }) => {
  // const classes = useStyles();
  /* const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex, e) => {
    setIndex(selectedIndex);
  }; */
  // List of just available product photos (remove nulls)
  const photos = [
    product.photo_main,
    product.photo_1,
    product.photo_2,
    product.photo_3,
    product.photo_4
  ].filter(Boolean);

  /* const params = {
    spaceBetween: 30,
    rebuildOnUpdate: true,
    pagination: {
      el: ".swiper-pagination",
      type: "fraction",
      clickable: true
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev"
    }
  }; */

  return (
    <Carousel>
      {photos && photos.map(photo => (
        <Carousel.Item interval={300}>
          <Zoom zoomMargin={40} transitionDuration={450}>
          <img
            src={photo}
            alt="First slide"
            style={{width: '100%', height:'15rem',  borderRadius: '0px', marginBottom: '2rem', margin:"auto", resize:'true', objectFit: "fill" }}
          />
          </Zoom>
          
          {/* <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption> */}
        </Carousel.Item>
      ))}
    </Carousel>

  );
};

export default ProductImages;
