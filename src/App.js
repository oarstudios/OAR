  import React, { useEffect, useState } from 'react';
  import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
  import { FaWhatsapp } from 'react-icons/fa';
  import './App.css';

  // Components
  import Navbar from './Components/Home/Navbar/Navbar';
  import SliderNew from './Components/Home/SliderNew/SliderNew';
  import AboutUs from './Components/Home/About Us/AboutUs';
  import FAQ from './Components/Home/FAQ/FAQ';
  import Footer from './Components/Home/Footer/Footer';
  import FooterMain from './Components/Home/Footer/FooterMain';
  import OurWorks from './Components/Home/Our Works/OurWorks';
  import OurProjects from './Components/Home/Our Projects/OurProjects';
  import OurWorksDetail from './Components/Our Works Detail/OurWorksDetail';
  import LatestArticle from './Components/Home/Latest Article/LatestArticle';
  import Blogs from './Components/Blogs/Blogs';
  import Loader from './Components/Loader';
  import ScrollToTop from './Components/ScrollToTop';
  import SliderUp from './Components/Home/SliderNew/SliderUp';
  import Cursor from './Components/Cursor';

    function App() {
      const [loading, setLoading] = useState(true);

      useEffect(() => {
        // Simulate loading time
        const timer = setTimeout(() => setLoading(false), 3000);
        return () => clearTimeout(timer);
      }, []);

      const handleWhatsAppClick = () => {
        const phoneNumber = '+918976616411';
        const message = 'Hello, I would like to know more about your services.';
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
      };

      return (
      
        <div className="allComps">
          {!loading && (
            <button
              type="button"
              className="floating-whatsapp"
              onClick={handleWhatsAppClick}
              aria-label="Contact us on WhatsApp"
              title="Contact us on WhatsApp"
            >
              <FaWhatsapp aria-hidden="true" />
            </button>
          )}
          {!loading && (
            <div className="mbcMain" data-zoom>
              {/* <div className="mbcInner" data-zoom>
                <div className="mbc" onClick={handleWhatsAppClick}>
                  MESSAGE US
                </div>
              </div> */}
            </div>
          )}

        <div className="scroll-container" data-zoom>
          <Router>
            {!loading && <Navbar />}
            <Routes>
              <Route
                path="/"
                element={
                  loading ? (
                    <Loader />
                  ) : (
                    <>
                      <ScrollToTop />
                      <div id="slider">
                        {/* <SliderNew /> */}
                        <SliderUp/>
                      </div>
                      <div id="about">
                        <AboutUs />
                      </div>
                      <div id="services">
                        <OurWorks />
                      </div>
                      <div id="work">
                        <OurProjects />
                      </div>
                      <div id="blogs">
                        <LatestArticle />
                      </div>
                      <div id="faq">
                        <FAQ />
                      </div>
                    </>
                  )
                }
              />
              <Route path="/our-works/:id" element={!loading && <OurWorksDetail />} />
              <Route path="/blogs/:id" element={!loading && <Blogs />} />
            </Routes>
            <div className="footer-wrapper">
              <div id="contact">{!loading && <Footer />}</div>
              {!loading && <FooterMain />}
            </div>
          </Router>
        </div>
      </div>
    );
  }

  export default App;
