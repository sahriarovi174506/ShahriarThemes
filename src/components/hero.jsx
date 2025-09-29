import { Container, Button } from "react-bootstrap";
import BtnText from "./btntext";

// Slider
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Navigation, Pagination } from "swiper/modules";
import Img1 from "../assets/img/hero-demo-1.jpg.webp";
import Img2 from "../assets/img/hero-demo-2.jpg.webp";
import Img3 from "../assets/img/hero-demo-3.jpg.webp";
import Img4 from "../assets/img/hero-demo-4.jpg.webp";
import Img5 from "../assets/img/hero-demo-5.jpg.webp";
import CustomizeIcon from "../assets/img/coding-language.png";
import FreeIcon from "../assets/img/downloads.png";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Hero = () => {
  return (
    <div className="hero_area text-center d-flex align-items-center justify-content-center">
      <Container>
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="content_block">
              <h1 className="title_64">
                Professional &<br /> Free Website
                <br />
                Templates
              </h1>
              <p className="pt_25 pb_25">
                Download free portfolios, blogs, and small business websites.
                <br />
                Need a custom website? We can build it for you.
              </p>
              <div className="hero_btns d-flex align-items-center gap-3">
                <a class="button button_one button_with_icon" href="#">
                  <BtnText
                    text="Free Templates"
                    icon={FreeIcon}
                    alt="FreeIcon"
                  />
                </a>
                <a class="button button_two button_with_icon" href="#">
                  <BtnText
                    text="Custom Website"
                    icon={CustomizeIcon}
                    alt="CustomizeIcon"
                  />
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <Swiper
              modules={[EffectFade, Autoplay, Navigation, Pagination]}
              effect="fade"
              speed={1000}
              // autoplay={{ delay: 3000, disableOnInteraction: false }}
              navigation
              pagination={{ clickable: true }}
              className="rounded-2xl overflow-hidden shadow-lg"
            >
              <SwiperSlide>
                <img src={Img1} alt="Slide 1" className="w-full h-full" />
              </SwiperSlide>
              <SwiperSlide>
                <img src={Img2} alt="Slide 2" className="w-full h-full" />
              </SwiperSlide>
              <SwiperSlide>
                <img src={Img3} alt="Slide 3" className="w-full h-full" />
              </SwiperSlide>
              <SwiperSlide>
                <img src={Img4} alt="Slide 4" className="w-full h-full" />
              </SwiperSlide>
              <SwiperSlide>
                <img src={Img5} alt="Slide 5" className="w-full h-full" />
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Hero;
