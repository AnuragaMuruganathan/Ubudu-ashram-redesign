"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import LocalImage from "@/components/local-image";
import { books } from "@/lib/site-data";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "@/components/icons";

export default function BookShelf() {
  const shelf = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateControls = useCallback(() => {
    const element = shelf.current;
    if (!element) return;
    setCanPrev(element.scrollLeft > 4);
    setCanNext(element.scrollLeft + element.clientWidth < element.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(updateControls);
    window.addEventListener("resize", updateControls);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateControls);
    };
  }, [updateControls]);

  const move = (direction: number) => {
    const element = shelf.current;
    if (!element) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: direction * Math.min(element.clientWidth * 0.75, 680), behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section className="section books-section" id="books" aria-labelledby="books-title">
      <div className="page-shell">
        <div className="section-heading-row">
          <h2 id="books-title">Wisdom beyond the cushion.</h2>
          <div className="shelf-controls" aria-label="Book carousel controls">
            <button type="button" aria-label="Previous books" onClick={() => move(-1)} disabled={!canPrev}><ChevronLeft /></button>
            <button type="button" aria-label="Next books" onClick={() => move(1)} disabled={!canNext}><ChevronRight /></button>
          </div>
        </div>
        <p className="section-intro">Books by Anand Krishna on yoga, meditation and conscious living.</p>
        <div className="book-shelf" ref={shelf} onScroll={updateControls}>
          {books.map((book) => (
            <a className="book" key={book.title} href={book.href} target="_blank" rel="noreferrer">
              <div className="book-cover">
                <LocalImage src={book.image} alt="" sizes="(max-width: 430px) 72vw, (max-width: 700px) 58vw, (max-width: 900px) 33vw, (max-width: 1080px) 25vw, 210px" />
              </div>
              <h3>{book.title}</h3><span>View book <ArrowUpRight /></span>
            </a>
          ))}
        </div>
        <a className="text-link books-contact" href="https://wa.me/62811144959?text=Hello%2C%20I%20would%20like%20to%20ask%20about%20Anand%20Krishna%27s%20books." target="_blank" rel="noreferrer">
          Ask about book orders <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
