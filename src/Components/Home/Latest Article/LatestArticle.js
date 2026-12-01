import React, { useEffect, useRef, useState } from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "./LatestArticle.css";

import blog1 from "../../../Images/blog2.png";
import blog2 from "../../../Images/blog3.png";
import blog3 from "../../../Images/blog5.png";
import blog4 from "../../../Images/blog7.png";
import blog5 from "../../../Images/blog9.png";
import blog6 from "../../../Images/blog11.png";
import blog7 from "../../../Images/blog13.png";
import blog8 from "../../../Images/blog15.png";

const articles = [
  {
    id: 1,
    image: blog1,
    category: "BUSINESS",
    title: "Custom Websites vs. WordPress: Make the right choice.",
    timeAgo: "6 weeks ago",
  },
  {
    id: 2,
    image: blog2,
    category: "BUSINESS",
    title: "Is a Website Necessary for a Growing Business?",
    timeAgo: "5 weeks ago",
  },
  {
    id: 3,
    image: blog3,
    category: "MARKETING",
    title:
      "Why Digital Marketing is a Game-Changer for Small-Scale Businesses",
    timeAgo: "5 weeks ago",
  },
  {
    id: 4,
    image: blog4,
    category: "MARKETING",
    title:
      "Why having a Website will boost your Digital Marketing growth",
    timeAgo: "3 weeks ago",
  },
  {
    id: 5,
    image: blog5,
    category: "MARKETING",
    title: "Drive More Traffic to Your Resort with These SEO Tips",
    timeAgo: "2 weeks ago",
  },
  {
    id: 6,
    image: blog6,
    category: "DEVELOPMENT",
    title: "How to Build a High-Converting E-Commerce Website",
    timeAgo: "2 weeks ago",
  },
  {
    id: 7,
    image: blog7,
    category: "DESIGNING",
    title: "Why High-Quality Web Design Matters for Your Brand",
    timeAgo: "3 days ago",
  },
  {
    id: 8,
    image: blog8,
    category: "BRANDING",
    title: "The Role of Branding in Building Customer Loyalty",
    timeAgo: "8 hours ago",
  },
];

const getSlidesToShow = () => {
  if (typeof window === "undefined") return 3;

  if (window.innerWidth <= 576) return 1;
  if (window.innerWidth <= 1024) return 2;

  return 3;
};

function LatestArticle() {
  const sliderRef = useRef(null);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(
    getSlidesToShow
  );

  const lastSlide = Math.max(
    0,
    articles.length - slidesToShow
  );

  useEffect(() => {
    const handleResize = () => {
      setSlidesToShow(getSlidesToShow());
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (currentSlide > lastSlide) {
      sliderRef.current?.slickGoTo(lastSlide, true);
      setCurrentSlide(lastSlide);
    }
  }, [currentSlide, lastSlide]);

  const settings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 550,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    swipe: true,
    swipeToSlide: true,
    draggable: true,
    touchMove: true,
    accessibility: true,
    waitForAnimate: true,
    cssEase: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",

    beforeChange: (oldIndex, newIndex) => {
      setCurrentSlide(newIndex);
    },
  };

  const progress =
    ((Math.min(currentSlide, lastSlide) + 1) /
      (lastSlide + 1)) *
    100;

  return (
    <>
      <section className="latest-article">

        {/* Heading and navigation arrows */}
        <div className="latest-article-header">

          <div className="latest-article-title">
            <h2>Latest Articles</h2>
          </div>

          <div className="latest-article-navigation">

            <button
              type="button"
              className="latest-nav-btn"
              aria-label="Previous article"
              disabled={currentSlide === 0}
              onClick={() => sliderRef.current?.slickPrev()}
            >
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5" />
                <path d="M12 19L5 12L12 5" />
              </svg>
            </button>

            <button
              type="button"
              className="latest-nav-btn"
              aria-label="Next article"
              disabled={currentSlide >= lastSlide}
              onClick={() => sliderRef.current?.slickNext()}
            >
              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12H19" />
                <path d="M12 5L19 12L12 19" />
              </svg>
            </button>

          </div>
        </div>

        {/* Articles slider */}
        <Slider
          ref={sliderRef}
          {...settings}
          className="articles-slider"
        >
          {articles.map((article) => (
            <div
              className="latest-article-slide"
              key={article.id}
            >
              <a
                href={`/blogs/${article.id}`}
                className="article-card"
                draggable={false}
              >
                <div className="article-image-wrapper">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="article-image"
                    loading="lazy"
                    draggable={false}
                  />
                </div>

                <div className="article-content">

                  <div className="article-meta">
                    <span className="category">
                      {article.category}
                    </span>

                    <span className="time">
                      {article.timeAgo}
                    </span>
                  </div>

                  <h3 className="article-title">
                    {article.title}
                  </h3>

                  <div className="article-read-more">
                    <span>Read article</span>

                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M7 17L17 7" />
                      <path d="M7 7H17V17" />
                    </svg>
                  </div>

                </div>
              </a>
            </div>
          ))}
        </Slider>

        {/* Slider progress */}
        <div className="latest-article-footer">

          <div className="latest-slide-counter">
            <span>
              {String(currentSlide + 1).padStart(2, "0")}
            </span>

            <span className="counter-separator">/</span>

            <span className="counter-total">
              {String(lastSlide + 1).padStart(2, "0")}
            </span>
          </div>

          <div
            className="latest-progress-track"
            role="progressbar"
            aria-label="Article slider progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <div
              className="latest-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="latest-slide-hint">
            Swipe to explore
          </span>

        </div>
      </section>

      <div className="latest-article-bottom-line" />
    </>
  );
}

export default LatestArticle;