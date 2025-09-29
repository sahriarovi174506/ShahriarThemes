import { useEffect, useRef, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import CountUp from "react-countup";
import Icon1 from "../assets/img/Countries-Served.png";
import Icon2 from "../assets/img/Products-Listed.png";
import Icon3 from "../assets/img/Happy-Customers.png";
import Icon4 from "../assets/img/Orders-Completed.png";

function Counter() {
  const [startCount, setStartCount] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStartCount(true);
          observer.disconnect(); // run once
        }
      },
      { threshold: 0.3 } // 30% visible triggers
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  return (
    <div className="counter_area py_80" ref={counterRef}>
      <Container>
        <Row>
          <Col md={8} className="mx-auto">
            <div className="section_top text-white text-center pb_50">
              <h2 className="title_42 pb_10 pb_15 text_accent">
                Trusted by Thousands Worldwide
              </h2>
              <p>
                Discover how our marketplace is connecting buyers and sellers
                across the globe. From products sold to happy customers, these
                numbers tell our story of growth and trust.
              </p>
            </div>
          </Col>
        </Row>
        <Row>
          <Col md={3} sm={6}>
            <div className="counter_box">
              <div className="counter_icon">
                <img src={Icon1} className="white_img" alt="Countries_served" />
              </div>
              <h3 className="title_24 f_600 pb_15 text-white">
                Countries Served
              </h3>
              <div className="counter_wrap d-flex text_accent align-items-center">
                {startCount && (
                  <CountUp
                    className="title_48 f_700"
                    start={0}
                    end={20}
                    duration={3}
                    separator=","
                  />
                )}
                <span className="title_48 f_700">+</span>
              </div>
            </div>
          </Col>

          <Col md={3} sm={6}>
            <div className="counter_box">
              <div className="counter_icon">
                <img src={Icon2} className="white_img" alt="Products_Listed" />
              </div>
              <h3 className="title_24 f_600 pb_15 text-white">
                Products Listed
              </h3>
              <div className="counter_wrap d-flex text_accent align-items-center">
                {startCount && (
                  <CountUp
                    className="title_48 f_700"
                    start={0}
                    end={50}
                    duration={3}
                    separator=","
                  />
                )}
                <span className="title_48 f_700">+</span>
              </div>
            </div>
          </Col>

          <Col md={3} sm={6}>
            <div className="counter_box">
              <div className="counter_icon">
                <img src={Icon3} className="white_img" alt="Happy_Customers" />
              </div>
              <h3 className="title_24 f_600 pb_15 text-white">
                Happy Customers
              </h3>
              <div className="counter_wrap d-flex text_accent align-items-center">
                {startCount && (
                  <CountUp
                    className="title_48 f_700"
                    start={0}
                    end={150}
                    duration={3}
                    separator=","
                  />
                )}
                <span className="title_48 f_700">+</span>
              </div>
            </div>
          </Col>

          <Col md={3} sm={6}>
            <div className="counter_box">
              <div className="counter_icon">
                <img src={Icon4} className="white_img" alt="Orders_Completed" />
              </div>
              <h3 className="title_24 f_600 pb_15 text-white">
                Orders Completed
              </h3>
              <div className="counter_wrap d-flex text_accent align-items-center">
                {startCount && (
                  <CountUp
                    className="title_48 f_700"
                    start={0}
                    end={250}
                    duration={3}
                    separator=","
                  />
                )}
                <span className="title_48 f_700">+</span>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Counter;
