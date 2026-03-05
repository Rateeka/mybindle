import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HomePageView from "../views/HomePageView";
import { FEATURES, TESTIMONIALS } from "../models/homePageModel";

gsap.registerPlugin(ScrollTrigger);

const HomePageController = () => {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const connectionsRef = useRef(null);
  const installRef = useRef(null);
  const smileRef = useRef(null);
  const testimonialsRef = useRef(null);
  const downloadRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-main .hero-content", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      gsap.from(".hero-main .hero-phones", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        delay: 0.2,
        ease: "power3.out"
      });

      const fadeUpSections = [
        { ref: featuresRef, selector: ".feature-card" },
        { ref: connectionsRef, selector: ".connection-card" },
        { ref: installRef, selector: ".install-step" },
        { ref: smileRef, selector: ".smile-inner" },
        { ref: testimonialsRef, selector: ".testimonial-card" },
        { ref: downloadRef, selector: ".download-inner" }
      ];

      fadeUpSections.forEach(({ ref, selector }) => {
        if (!ref?.current) return;
        gsap.from(ref.current.querySelectorAll(selector), {
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%"
          },
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: "power2.out"
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <HomePageView
      rootRef={rootRef}
      heroRef={heroRef}
      featuresRef={featuresRef}
      connectionsRef={connectionsRef}
      installRef={installRef}
      smileRef={smileRef}
      testimonialsRef={testimonialsRef}
      downloadRef={downloadRef}
      features={FEATURES}
      testimonials={TESTIMONIALS}
    />
  );
};

export default HomePageController;

