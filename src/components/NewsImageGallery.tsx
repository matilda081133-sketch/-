'use client';

import { useEffect, useState } from 'react';
import type { NewsGalleryImage } from '@/data/news';

interface NewsImageGalleryProps {
  images: NewsGalleryImage[];
}

export default function NewsImageGallery({ images }: NewsImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % images.length));
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        setActiveIndex((prev) =>
          prev === null ? 0 : (prev - 1 + images.length) % images.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, images.length]);

  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      <div className="news-gallery-grid">
        {images.map((img, idx) => (
          <figure key={img.src} className="news-gallery-item">
            <button
              type="button"
              className="news-gallery-trigger"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Открыть в крупном размере: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                loading="lazy"
                decoding="async"
                className="news-gallery-img"
              />
              <span className="news-gallery-hint" aria-hidden="true">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
                <span>Открыть крупнее</span>
              </span>
            </button>
          </figure>
        ))}
      </div>

      {activeImage && (
        <div
          className="news-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="news-lightbox-close"
            onClick={() => setActiveIndex(null)}
            aria-label="Закрыть"
          >
            ×
          </button>

          <div
            className="news-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              className="news-lightbox-img"
            />
            <div className="news-lightbox-bar">
              {images.length > 1 && (
                <button
                  type="button"
                  className="news-lightbox-nav"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null ? 0 : (prev - 1 + images.length) % images.length
                    )
                  }
                  aria-label="Предыдущее изображение"
                >
                  ←
                </button>
              )}
              <span className="news-lightbox-caption">{activeImage.alt}</span>
              {images.length > 1 && (
                <button
                  type="button"
                  className="news-lightbox-nav"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % images.length
                    )
                  }
                  aria-label="Следующее изображение"
                >
                  →
                </button>
              )}
              <a
                href={activeImage.src}
                target="_blank"
                rel="noopener noreferrer"
                className="news-lightbox-link"
              >
                Открыть файл
              </a>
            </div>
          </div>
        </div>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .news-gallery-grid {
              margin-top: 32px;
              display: grid;
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 24px;
              align-items: start;
            }
            @media (max-width: 640px) {
              .news-gallery-grid {
                grid-template-columns: 1fr;
                gap: 20px;
              }
            }
            .news-gallery-item {
              margin: 0;
            }
            .news-gallery-trigger {
              display: block;
              width: 100%;
              padding: 0;
              border: 1px solid rgba(23, 50, 77, 0.14);
              background: var(--color-cream, #F7F4ED);
              cursor: pointer;
              text-align: left;
              overflow: hidden;
              box-shadow: 0 4px 16px rgba(16, 39, 59, 0.06);
              transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
            }
            .news-gallery-trigger:hover {
              transform: translateY(-2px);
              border-color: var(--color-primary, #17324D);
              box-shadow: 0 10px 26px rgba(16, 39, 59, 0.12);
            }
            .news-gallery-trigger:focus-visible {
              outline: 3px solid var(--color-primary, #17324D);
              outline-offset: 3px;
            }
            .news-gallery-img {
              width: 100%;
              height: auto;
              display: block;
            }
            .news-gallery-hint {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 6px;
              padding: 10px 12px;
              font-size: 13px;
              font-weight: 500;
              color: var(--color-primary, #17324D);
              background: var(--color-white, #FFFFFF);
              border-top: 1px solid rgba(23, 50, 77, 0.1);
            }
            .news-lightbox-backdrop {
              position: fixed;
              inset: 0;
              z-index: 9999;
              background: rgba(10, 22, 34, 0.92);
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              padding: 16px;
              box-sizing: border-box;
            }
            .news-lightbox-close {
              position: fixed;
              top: 16px;
              right: 16px;
              min-width: 44px;
              min-height: 44px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              border: 1px solid rgba(255, 255, 255, 0.28);
              background: rgba(16, 39, 59, 0.85);
              color: #FFFFFF;
              font-size: 26px;
              line-height: 1;
              cursor: pointer;
              z-index: 10000;
              border-radius: 4px;
            }
            .news-lightbox-close:hover {
              background: rgba(255, 255, 255, 0.16);
            }
            .news-lightbox-close:focus-visible {
              outline: 2px solid #FFFFFF;
              outline-offset: 2px;
            }
            .news-lightbox-content {
              display: flex;
              flex-direction: column;
              align-items: center;
              max-width: min(94vw, 900px);
              max-height: 92vh;
            }
            .news-lightbox-img {
              max-width: min(94vw, 900px);
              max-height: 82vh;
              width: auto;
              height: auto;
              object-fit: contain;
              display: block;
              box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);
              background: #FFFFFF;
            }
            .news-lightbox-bar {
              margin-top: 12px;
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 12px;
              flex-wrap: wrap;
              color: rgba(255, 255, 255, 0.92);
              font-size: 13.5px;
              text-align: center;
            }
            .news-lightbox-caption {
              max-width: 520px;
              line-height: 1.4;
            }
            .news-lightbox-nav {
              min-width: 44px;
              min-height: 44px;
              padding: 0 14px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              border: 1px solid rgba(255, 255, 255, 0.28);
              background: rgba(255, 255, 255, 0.1);
              color: #FFFFFF;
              font-size: 14px;
              font-weight: 500;
              cursor: pointer;
              border-radius: 4px;
            }
            .news-lightbox-nav:hover {
              background: rgba(255, 255, 255, 0.2);
            }
            .news-lightbox-nav:focus-visible {
              outline: 2px solid #FFFFFF;
              outline-offset: 2px;
            }
            .news-lightbox-link {
              color: #DFC394;
              text-decoration: underline;
              text-underline-offset: 3px;
              min-height: 44px;
              display: inline-flex;
              align-items: center;
              padding: 0 6px;
            }
            .news-lightbox-link:hover {
              color: #FFFFFF;
            }
          `,
        }}
      />
    </>
  );
}
