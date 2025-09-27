import { Col, Container, Row } from "react-bootstrap";
import CountUp from "react-countup";

function Counter() {
  return (
    <div className="counter_area py_80">
      <Container>
        <Row>
          <Col md={8} className="mx-auto">
            <div className="section_top text-center pb_50">
              <h2 className="title_42 pb_10 pb_15">Trusted by Thousands Worldwide</h2>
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
              <h3 className="title_24 f_600 pb_15">Countries Served</h3>
              <div className="counter_wrap d-flex align-items-center">
                <CountUp
                  className="title_48 f_700"
                  start={0}
                  end={20}
                  duration={3}
                  separator=","
                />
                <span className="title_48 f_700">+</span>
              </div>
            </div>
          </Col>
          <Col md={3} sm={6}>
            <div className="counter_box">
              <h3 className="title_24 f_600 pb_15">Products Listed</h3>
              <div className="counter_wrap d-flex align-items-center">
                <CountUp
                  className="title_48 f_700"
                  start={0}
                  end={50}
                  duration={3}
                  separator=","
                />
                <span className="title_48 f_700">+</span>
              </div>
            </div>
          </Col>
          <Col md={3} sm={6}>
            <div className="counter_box">
              <h3 className="title_24 f_600 pb_15">Happy Customers</h3>
              <div className="counter_wrap d-flex align-items-center">
                <CountUp
                  className="title_48 f_700"
                  start={0}
                  end={150}
                  duration={3}
                  separator=","
                />
                <span className="title_48 f_700">+</span>
              </div>
            </div>
          </Col>
          <Col md={3} sm={6}>
            <div className="counter_box">
              <h3 className="title_24 f_600 pb_15">Orders Completed</h3>
              <div className="counter_wrap d-flex align-items-center">
                <CountUp
                  className="title_48 f_700"
                  start={0}
                  end={250}
                  duration={3}
                  separator=","
                />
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
