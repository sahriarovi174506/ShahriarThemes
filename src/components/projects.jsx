import React, { useEffect, useRef, useState } from "react";
import mixitup from "mixitup";
import Img1 from "../assets/img/hero-demo-1.jpg.webp";
import Img2 from "../assets/img/hero-demo-2.jpg.webp";
import Img3 from "../assets/img/hero-demo-3.jpg.webp";
import Img4 from "../assets/img/hero-demo-4.jpg.webp";
import Img5 from "../assets/img/hero-demo-5.jpg.webp";
import { Col, Container, Row } from "react-bootstrap";
import BtnText from "./btntext";
import ReadMore from "../assets/img/read-more.png";
import PreviewIcon from "../assets/img/external-link.png";
import Star from "../assets/img/star.png";

// Projects
export default function Projects() {
  const containerRef = useRef(null);
  const mixerRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [counts, setCounts] = useState({ all: 0, porfolio: 0, ecommerce: 0 });

  useEffect(() => {
    if (containerRef.current) {
      // Initialize MixItUp
      mixerRef.current = mixitup(containerRef.current, {
        selectors: { target: ".mix" },
        animation: { duration: 500 },
      });

      // Count items by category
      const allItems = containerRef.current.querySelectorAll(".mix");
      const porfolioItems =
        containerRef.current.querySelectorAll(".mix.porfolio");
      const ecommerceItems =
        containerRef.current.querySelectorAll(".mix.ecommerce");

      setCounts({
        all: allItems.length,
        porfolio: porfolioItems.length,
        ecommerce: ecommerceItems.length,
      });

      // Cleanup
      return () => {
        if (mixerRef.current) {
          mixerRef.current.destroy();
        }
      };
    }
  }, []);

  // Filter function based on tags
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (!mixerRef.current) return;

    if (term === "") {
      mixerRef.current.filter("all");
    } else {
      const filteredProjects = Array.from(
        containerRef.current.querySelectorAll(".mix")
      ).filter((mixElement) => {
        const imgElement = mixElement.querySelector("img");
        if (!imgElement) return false;

        const tags = imgElement.getAttribute("data-tags") || "";
        return tags.toLowerCase().includes(term);
      });

      if (filteredProjects.length > 0) {
        mixerRef.current.filter(filteredProjects);
      } else {
        mixerRef.current.filter(".none"); // show nothing
      }
    }
  };

  return (
    <div className="project_area">
      <Container>
        <Row className="project_row mb-5">
          <Col md={8} className="mx-auto">
            <div className="section_top text-center mb-4">
              <h2 className="title_48 pb-4">Download Websites For Free</h2>
              <p>
                Discover a collection of ready-made, high-quality website
                templates. Browse, preview, and download them for free to
                kickstart your next project.
              </p>
            </div>
            <Row>
              <Col md={7} className="mx-auto">
                <div className="search_box">
                  <input
                    type="text"
                    id="search-bar"
                    placeholder="Search Websites Here..."
                    value={searchTerm}
                    onChange={handleSearch}
                  />
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
        <Row className="g-5">
          <Col md={3} lg={3} sm={1}>
            <div className="project_left">
              <div className="mixitup_navs">
                <button className="mixitup_nav" data-filter="all">
                  <span>All</span>
                  <span className="item_number">{counts.all}</span>
                </button>
                <button className="mixitup_nav" data-filter=".porfolio">
                  <span>Portfolio</span>
                  <span className="item_number">{counts.porfolio}</span>
                </button>
                <button className="mixitup_nav" data-filter=".ecommerce">
                  <span>E-commerce</span>
                  <span className="item_number">{counts.ecommerce}</span>
                </button>
              </div>
            </div>
          </Col>
          <Col md={9} lg={9} sm={1}>
            <div ref={containerRef} className="mixitup_row">
              <div className="mix porfolio">
                <ProjectCard
                  tags="portfolio website, resume website"
                  img={Img1}
                  star={Star}
                  starClass="stars"
                  alt="Project 1"
                  downloadCounts="9"
                  reviews="20"
                  title="Portfolio Website"
                  saleStatusClass="sale_Status free"
                  desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                />
              </div>
              <div className="mix ecommerce">
                <ProjectCard
                  tags="Ecommerce website, business website"
                  img={Img2}
                  star={Star}
                  starClass="stars"
                  alt="Project 2"
                  downloadCounts="10"
                  reviews="25"
                  title="Ecommerce Website"
                  saleStatusClass="sale_Status Premium"
                  desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                />
              </div>
              <div className="mix porfolio">
                <ProjectCard
                  tags="Multinational company website"
                  img={Img3}
                  star={Star}
                  starClass="stars four_stars"
                  alt="Project 3"
                  downloadCounts="20"
                  reviews="40"
                  title="Multinational company Website"
                  saleStatusClass="sale_Status Premium"
                  desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod."
                />
              </div>
              <div className="mix ecommerce">
                <ProjectCard
                  tags="hospital website"
                  img={Img4}
                  star={Star}
                  starClass="stars"
                  alt="Project 4"
                  downloadCounts="30"
                  reviews="50"
                  title="Hospital Website"
                  saleStatusClass="sale_Status free"
                  desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                />
              </div>
              <div className="mix porfolio">
                <ProjectCard
                  tags="Marketplace website"
                  img={Img5}
                  star={Star}
                  starClass="stars three_stars"
                  alt="Project 5"
                  downloadCounts="40"
                  reviews="10"
                  saleStatusClass="sale_Status free"
                  title="Marketplace Website"
                  desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

// ProjectCard
function ProjectCard(props) {
  return (
    <div className="Project_Card">
      <a href="shahriar-themes.vercel.app" className="project_img">
        <img src={props.img} alt={props.alt} data-tags={props.tags} />
        <div className="preview_icon">
          <span className="text_sm text-black mr_10">Watch Live</span>
          <img src={PreviewIcon} alt="PreviewIcon" />
        </div>
        <div className={props.saleStatusClass}>
          <span>{props.saleStatus}</span>
        </div>
      </a>
      <div className="project_info pt_20">
        <h3 className="title_20">{props.title}</h3>
        <p className="text_md">{props.desc}</p>
        <div className="project_bottom d-flex align-items-end justify-content-between">
          <div className="project_bottom_left">
            <div className="review d-flex align-items-center pt_8 pb_8">
              <div className={props.starClass}>
                <img src={props.star} alt="Star" />
                <img src={props.star} alt="Star" />
                <img src={props.star} alt="Star" />
                <img src={props.star} alt="Star" />
                <img src={props.star} alt="Star" />
              </div>
              <span className="d-block text_sm">
                <span className="NumberofReviews pl_5">({props.reviews})</span>
              </span>
            </div>
            <p className="text_sm">
              <span className="download_Counts">{props.downloadCounts}</span>{" "}
              Downloads
            </p>
          </div>
          {/* <a href="#" className="site_icon transparent_icon">
            <img src={ReadMore} alt="Read More" />
          </a> */}
          <a className="button button_two button_with_icon" href="#">
            <BtnText text="Read More" icon={ReadMore} />
          </a>
        </div>
      </div>
    </div>
  );
}
