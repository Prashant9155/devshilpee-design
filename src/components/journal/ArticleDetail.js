// src/components/journal/ArticleDetail.js
import React, { useMemo } from "react";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import { formatDate, JOURNAL } from "./JOURNAL"; // adjust path if needed
import { OurJournalGrid } from "./OurJournalGrid";

/**
 * Helper: render a single paragraph line with inline bolding for "Label: value" patterns.
 * - If a line contains a first colon ":", we render the part before the first colon as bold (including the colon)
 *   and the rest as normal text. This matches patterns like "Project Type: Basic Interiors".
 */
function renderInlineBoldLine(line) {
  // preserve leading/trailing whitespace for pre-wrap
  const trimmed = line.trim();

  // if empty string return null (will be handled by caller)
  if (!trimmed) return null;

  // If line contains list marker "- " at start, we shouldn't be here.
  if (trimmed.startsWith("- ")) return null;

  // If line contains a first colon and the left side is short enough, treat it as label
  const colonIndex = trimmed.indexOf(":");
  if (colonIndex > 0) {
    const left = trimmed.slice(0, colonIndex + 1); // include colon
    const right = trimmed.slice(colonIndex + 1).trim();
    return (
      <p className="mt-3 text-base leading-7 text-[#323232] whitespace-pre-wrap">
        <strong className="font-semibold">{left} </strong>
        {right}
      </p>
    );
  }

  // fallback plain paragraph
  return (
    <p className="mt-3 text-base leading-7 text-[#323232] whitespace-pre-wrap">
      {trimmed}
    </p>
  );
}

/**
 * Top-level ArticleDetail component.
 * Accepts `article` where `article.content` is an array of strings (like your current JOURNAL.js).
 */
export function ArticleDetail({ article, onBack, related = [] }) {
 
  const rest = useMemo(() => JOURNAL.slice(1), []);
   if (!article) return null;

  // Parser: iterate content array and build renderable nodes (handles grouping lists)
  const renderContentFromStrings = (contentArray) => {
    const nodes = [];
    let listBuffer = null; // collects list items temporarily

    const flushListBuffer = () => {
      if (Array.isArray(listBuffer) && listBuffer.length > 0) {
        nodes.push(
          <ul
            key={`list-${nodes.length}`}
            className="mt-3 ml-6 list-disc text-[#323232]"
          >
            {listBuffer.map((li, idx) => (
              <li key={idx} className="mt-1">
                {/* For each list item, render inline label bolding if present */}
                {renderListItemContent(li)}
              </li>
            ))}
          </ul>
        );
        listBuffer = null;
      }
    };

    // Render a single list item line with label-style bolding if applicable
    const renderListItemContent = (line) => {
      const trimmed = line.replace(/^-+\s*/, "").trim();
      // If contains colon, bold left part
      const colonIndex = trimmed.indexOf(":");
      if (colonIndex > 0) {
        const left = trimmed.slice(0, colonIndex + 1);
        const right = trimmed.slice(colonIndex + 1).trim();
        return (
          <>
            <strong className="font-semibold">{left} </strong>
            <span>{right}</span>
          </>
        );
      }
      return <span>{trimmed}</span>;
    };

    contentArray.forEach((raw, i) => {
      // Normalize input: split multi-line strings into lines and process each line in order
      const lines = String(raw).split("\n");
      lines.forEach((line, liIdx) => {
        const lineIndex = `${i}-${liIdx}`;
        const trimmed = line.trim();

        // Blank line → flush any pending list and add spacing
        if (trimmed === "") {
          flushListBuffer();
          // Add an empty paragraph spacer if desired (we'll just add a small spacer)
          nodes.push(<div key={`sp-${lineIndex}`} className="my-3" />);
          return;
        }

        // Numbered heading like "1. Why ..." or "2. Average ..."
        if (/^\d+\.\s+/.test(trimmed)) {
          flushListBuffer();
          nodes.push(
            <h2
              key={`h-${lineIndex}`}
              className="mt-8 text-lg md:text-xl font-semibold"
            >
              {trimmed.replace(/^\d+\.\s+/, (m) => m)}{" "}
              {/* use full text (keeps numbering) */}
            </h2>
          );
          return;
        }

        // If line starts with a dash -> list item
        if (/^\-\s+/.test(trimmed)) {
          // start or continue list buffer
          listBuffer = Array.isArray(listBuffer) ? listBuffer : [];
          listBuffer.push(trimmed);
          return;
        }

        // If the line looks like a heading (All caps or ends with ':'), treat as heading
        if (
          /^[A-Z][A-Za-z0-9\s\-]{5,}:?$/.test(trimmed) &&
          trimmed.length < 60 &&
          /:$/.test(trimmed)
        ) {
          flushListBuffer();
          nodes.push(
            <h2
              key={`h2-${lineIndex}`}
              className="mt-8 text-lg md:text-xl font-semibold"
            >
              {trimmed.replace(/:$/, "")}
            </h2>
          );
          return;
        }

        // For any other normal line: flush list first, then render paragraph with inline bolding if "Label: ..."
        flushListBuffer();
        const inline = renderInlineBoldLine(trimmed);
        if (inline)
          nodes.push(React.cloneElement(inline, { key: `p-${lineIndex}` }));
      });
    });

    // flush at end
    flushListBuffer();
    return nodes;
  };

  const contentNodes = Array.isArray(article.content)
    ? renderContentFromStrings(article.content)
    : null;

  return (
    <div className="bg-[#F6F1E9]">
      <Navbar
        logoMobile="/blackMblLogo.png"
        logoDesktop="/blackDsktopLogo.png"
        menuColor="#000000"
        menuColorMbl="#ffffff"
        contactBg="#444444"
        contactTxt="#ffffff"
        scrolledBg="bg-[#F3F0EB] backdrop-blur"
      />

      {/* Hero */}
      <div className="max-w-5xl mx-auto pt-16 md:pt-24 px-4 md:px-0">
        <img src={article.cover} alt="" className="" />
        <section className="relative max-w-7xl w-full mx-auto ">
          <div className="absolute inset-0 -bottom-56 md:-bottom-40 z-10 flex items-end md:items-center">
            <div className="max-w-5xl w-full mx-auto md:px- text-black mt-32">
              <h1 className="text-xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                {article.title}
              </h1>

              <div className="mt-5 flex items-center gap-3">
                <img
                  src={article.author?.avatar}
                  alt={article.author?.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="text-sm md:text-base">
                  <div className="font-semibold text-black ">{article.author?.name}</div>
                </div>
            
              </div>
                  <p className="mt-3 text-sm md:text-lg text-black/80 max-w-3xl">
                  {article.excerpt}
                </p>
            </div>
          </div>
        </section>
      </div>

      {/* Article content */}
      <main className="w-full bg-[#F6F1E9] pt-56">
        <div className="max-w-5xl mx-auto px-4 md:px-0  py-12 md:py-16">
          <div className="prose prose-neutral max-w-none">{contentNodes}</div>
        </div>
      </main>
      <OurJournalGrid articles={rest} />
      <Footer />
    </div>
  );
}
