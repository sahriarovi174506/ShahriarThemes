import { Container, Row, Col, Accordion } from "react-bootstrap";

function FAQSection() {
  return (
    <div id="faq" className="faq_area">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8}>
            <div className="text-center mb-5">
              <h2 className="mb-4 title_42">Frequently Asked Questions</h2>
              <p>
                Find answers to the most common questions about downloading free<br />
                websites and ordering custom website designs.
              </p>
            </div>

            <Accordion defaultActiveKey="0" className="mt-5">
              <Accordion.Item eventKey="0">
                <Accordion.Header>Are the websites really free to download?</Accordion.Header>
                <Accordion.Body>
                  Yes! All the websites listed on our platform are completely free to
                  download and use. You can use them for learning, personal projects,
                  or even as a base for your business website.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="1">
                <Accordion.Header>Do I need coding skills to use the free websites?</Accordion.Header>
                <Accordion.Body>
                  Not necessarily. Many of our templates can be used right away by
                  simply uploading them to your hosting. However, if you want to
                  customize the design or functionality, basic HTML/CSS knowledge
                  will help.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2">
                <Accordion.Header>Can I order a custom website design?</Accordion.Header>
                <Accordion.Body>
                  Absolutely! If you want a website tailored specifically for your
                  brand, you can place an order with us. We design responsive,
                  SEO-friendly, and modern websites based on your requirements.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="3">
                <Accordion.Header>What is the difference between free and custom websites?</Accordion.Header>
                <Accordion.Body>
                  Free websites are pre-made templates available for instant download.
                  Custom websites are fully designed from scratch, ensuring they match
                  your business identity and unique needs.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="4">
                <Accordion.Header>Do you provide ongoing support?</Accordion.Header>
                <Accordion.Body>
                  Yes, for custom website orders we provide ongoing support, updates,
                  and improvements based on your plan. For free templates, support is
                  limited, but you can always reach out for paid customization.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="5">
                <Accordion.Header>How do I get started with a custom website order?</Accordion.Header>
                <Accordion.Body>
                  Getting started is simple! Just contact us with your requirements,
                  share your ideas (or reference designs if you have any), and we’ll
                  provide you with a free quote before starting the project.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default FAQSection;
