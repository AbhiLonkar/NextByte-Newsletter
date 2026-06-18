import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Contents from "./Contents";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ hero, sections }) {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        const split = new SplitType(titleRef.current, { types: "words" });
        gsap.from(split.words, {
          opacity: 0,
          y: 30,
          duration: 0.9,
          stagger: 0.05,
          ease: "power3.out",
          delay: 0.3,
        });
      }

      gsap.from(".hero-subtitle", {
        opacity: 0,
        y: 16,
        duration: 0.8,
        ease: "power2.out",
        delay: 0.75,
      });

      gsap.from(".hero-summary", {
        opacity: 0,
        y: 14,
        duration: 0.7,
        ease: "power2.out",
        delay: 0.9,
      });

      gsap.from(".hero-contents", {
        opacity: 0,
        y: 18,
        duration: 0.7,
        ease: "power2.out",
        delay: 1.05,
      });

      if (imageRef.current) {
        gsap.from(imageRef.current, {
          clipPath: "inset(100% 0 0 0)",
          duration: 1.2,
          ease: "expo.out",
          delay: 0.5,
        });

        gsap.to(imageRef.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      style={{ paddingBottom: "5rem", paddingTop: "1.5rem" }}
    >
      <div className="container-editorial">
        {/* Headline block */}
        <div
          style={{
            paddingBlock: "2.5rem",
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "1.5rem",
          }}
        >
          <h2
            ref={titleRef}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.8rem, 6.5vw, 6rem)",
              fontWeight: 500,
              lineHeight: "1.04",
              letterSpacing: "-0.025em",
              color: "var(--text-primary)",
              maxWidth: "18ch",
            }}
          >
            {hero.title}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 2fr",
              gap: "3rem",
              alignItems: "start",
              paddingTop: "0.5rem",
            }}
          >
            <div style={{ paddingTop: "0.3rem" }}>
              <p
                className="hero-subtitle"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(1rem, 1.3vw, 1.2rem)",
                  lineHeight: 1.65,
                  color: "var(--text-secondary)",
                  fontStyle: "italic",
                }}
              >
                {hero.subtitle}
              </p>
            </div>

            <div>
              <p
                className="hero-summary body-text"
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "clamp(0.95rem, 1.1vw, 1.08rem)",
                  lineHeight: 1.78,
                }}
              >
                {hero.summary}
              </p>
            </div>
          </div>
        </div>

        {/* Contents table */}
        <div className="hero-contents">
          <Contents sections={sections} />
        </div>

        {/* Feature image */}
        <figure
          style={{
            margin: "3rem 0 0",
            position: "relative",
          }}
        >
          <div style={{ overflow: "hidden", position: "relative" }}>
            <img
              ref={imageRef}
              src={hero.featureImage.src}
              alt={hero.featureImage.alt}
              className="editorial-image"
              style={{ aspectRatio: "16/9", objectFit: "cover", objectPosition: "top center", display: "block" }}
              loading="eager"
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23g)' opacity='0.04'/%3E%3C/svg%3E\")",
                pointerEvents: "none",
                mixBlendMode: "multiply",
              }}
              aria-hidden="true"
            />
          </div>

          <figcaption
            style={{
              paddingTop: "0.6rem",
              paddingBottom: "0.2rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              borderTop: "1px solid var(--border)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "0.72rem",
                color: "var(--text-muted)",
                letterSpacing: "0.03em",
                lineHeight: 1.5,
                maxWidth: "60ch",
                fontStyle: "italic",
              }}
            >
              {hero.featureImage.caption}
            </p>
            <span
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "0.65rem",
                color: "var(--border)",
                letterSpacing: "0.08em",
                whiteSpace: "nowrap",
                marginLeft: "2rem",
              }}
            >
              Fig. 01
            </span>
          </figcaption>
        </figure>

        {/* Scroll indicator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            paddingTop: "2rem",
            paddingBottom: "1rem",
          }}
        >
        </div>
      </div>
    </section>
  );
}
