import React, { useEffect, useRef, useState } from "react";
import mixitup from "mixitup";
import Img1 from "../assets/img/hero-demo-1.jpg.webp";
import Img2 from "../assets/img/hero-demo-2.jpg.webp";
import Img3 from "../assets/img/hero-demo-3.jpg.webp";
import Img4 from "../assets/img/hero-demo-4.jpg.webp";
import Img5 from "../assets/img/hero-demo-5.jpg.webp";
import { Col, Container, Row } from "react-bootstrap";
import BtnText from "./btntext";
import PreviewIcon from '../assets/img/preview.png'

// Projects
export default function Projects() {
  const containerRef = useRef(null);
  const mixerRef = useRef(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (containerRef.current) {
      // Initialize MixItUp
      mixerRef.current = mixitup(containerRef.current, {
        selectors: {
          target: ".mix",
        },
        animation: {
          duration: 500,
        },
      });

      // Cleanup on unmount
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
      // If search is empty, show all projects
      mixerRef.current.filter("all");
    } else {
      // Filter projects based on tags match
      const filteredProjects = Array.from(
        containerRef.current.querySelectorAll(".mix")
      )
        .filter((mixElement) => {
          const imgElement = mixElement.querySelector("img");
          if (!imgElement) return false;

          const tags = imgElement.getAttribute("data-tags") || "";
          return tags.toLowerCase().includes(term);
        })
        .map((mixElement) => mixElement);

      if (filteredProjects.length > 0) {
        // Show only matching projects
        mixerRef.current.filter(filteredProjects);
      } else {
        // If no matches, show nothing or all based on your preference
        mixerRef.current.filter(".none"); // Show nothing if no matches
      }
    }
  };

  return (
    <div className="project_area">
      <Container>
        <Row className="m-5">
          <Col md={8} className="mx-auto">
            <div className="section_top text-center mb-4">
              <h2 className="title_48 pb-4">Download Websites For Free</h2>
              <p>
                Discover a collection of ready-made, high-quality website
                templates. Browse, preview, and download them for free to
                kickstart your next project.
              </p>
            </div>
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
        <Row className="g-5">
          <Col md={4} lg={3} sm={1}>
            <div className="project_left">
              <div className="mixitup_navs">
                <button className="mixitup_nav" data-filter="all">
                  All
                </button>
                <button className="mixitup_nav" data-filter=".cat1">
                  Category 1
                </button>
                <button className="mixitup_nav" data-filter=".cat2">
                  Category 2
                </button>
              </div>
            </div>
          </Col>
          <Col md={8} lg={9} sm={1}>
            <div ref={containerRef} className="mixitup_row">
              <div className="mix cat1">
                <ProjectCard
                  tags="portfolio website, resume website"
                  img={Img1}
                  alt="Project 1"
                  title="Portfolio Website"
                  desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                />
              </div>
              <div className="mix cat2">
                <ProjectCard
                  tags="Ecommerce website, business website"
                  img={Img2}
                  alt="Project 2"
                  title="Ecommerce Website"
                  desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                />
              </div>
              <div className="mix cat1">
                <ProjectCard
                  tags="Multinational company website"
                  img={Img3}
                  alt="Project 3"
                  title="Multinational company Website"
                  desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod."
                />
              </div>
              <div className="mix cat2">
                <ProjectCard
                  tags="hospital website"
                  img={Img4}
                  alt="Project 4"
                  title="Hospital Website"
                  desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                />
              </div>
              <div className="mix cat1">
                <ProjectCard
                  tags="Marketplace website"
                  img={Img5}
                  alt="Project 5"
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
      <div className="project_img">
        <img src={props.img} alt={props.alt} data-tags={props.tags} />
      </div>
      <div className="project_info pt_20">
        <h3 className="title_20 pb_20">{props.title}</h3>
        <p className="text_md d-none">{props.desc}</p>
        <a href="#" className="button button_with_icon button_one">
          <BtnText text='Preview Live' icon={PreviewIcon} />
        </a>
      </div>
    </div>
  );
}
