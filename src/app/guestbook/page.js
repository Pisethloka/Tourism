"use client";

/**
 * src/app/guestbook/page.js - Next.js App Router Traveler Guestbook
 * Displays traveler notes, accurate rating breakdown, Spotlight/Grid views,
 * helpful upvotes, and a note submission form.
 */

import { useState, useEffect, useMemo, useCallback } from "react";
import {
  Star,
  MessageSquare,
  ThumbsUp,
  CheckCircle2,
  MapPin,
  Send,
  Calendar,
  Loader2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  SlidersHorizontal,
} from "lucide-react";
import {
  fetchGuestbookNotes,
  saveGuestbookNote,
  toggleLikeGuestbookNote,
  deleteGuestbookNote,
} from "../../services/api";

export default function GuestbookPage() {
  const [reviews, setReviews] = useState([]);
  const [loadingNotes, setLoadingNotes] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [newReview, setNewReview] = useState({
    name: "",
    location: "",
    stars: 5,
    comment: "",
  });

  const [hoverStars, setHoverStars] = useState(null);
  const [successToast, setSuccessToast] = useState(false);

  const [reviewFilter, setReviewFilter] = useState("ALL");
  const [viewMode, setViewMode] = useState("CAROUSEL");
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 4;

  useEffect(() => {
    let isMounted = true;
    async function loadNotes() {
      setLoadingNotes(true);
      const data = await fetchGuestbookNotes();
      if (isMounted) {
        setReviews(Array.isArray(data) ? data : []);
        setLoadingNotes(false);
      }
    }
    loadNotes();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleLikeReview = useCallback(async (id) => {
    let targetNote = null;
    setReviews((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          targetNote = r;
          return {
            ...r,
            likes: (r.likes || 0) + (r.isLiked ? -1 : 1),
            isLiked: !r.isLiked,
          };
        }
        return r;
      }),
    );
    if (targetNote) {
      await toggleLikeGuestbookNote(id, targetNote.likes, targetNote.isLiked);
    }
  }, []);

  const handleReviewSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!newReview.name || !newReview.comment || isSubmitting) return;
      setIsSubmitting(true);
      try {
        const result = await saveGuestbookNote(newReview);
        if (result.success) {
          setReviews(result.notes);
          setNewReview({
            name: "",
            location: "",
            stars: 5,
            comment: "",
          });
          setCarouselIndex(0);
          setCurrentPage(1);
          setSuccessToast(true);
          setTimeout(() => setSuccessToast(false), 4000);
        }
      } catch (err) {
        console.error("Failed to post note:", err);
      } finally {
        setIsSubmitting(false);
      }
    },
    [newReview, isSubmitting],
  );

  const handleDeleteReview = useCallback(async (id) => {
    setReviews((prev) => prev.filter((r) => r.id !== id));
    await deleteGuestbookNote(id);
  }, []);

  const filteredReviews = useMemo(() => {
    return reviews.filter((rev) => {
      if (reviewFilter === "5_STARS" && rev.stars !== 5) return false;
      if (reviewFilter === "MY_NOTES" && !rev.isMyNote) return false;
      return true;
    });
  }, [reviews, reviewFilter]);

  const ratingStats = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let sum = 0;
    reviews.forEach((r) => {
      const s = Math.min(5, Math.max(1, Math.round(r.stars || 5)));
      counts[s] = (counts[s] || 0) + 1;
      sum += s;
    });
    const total = reviews.length;
    const avgNumeric = total > 0 ? sum / total : 0;
    const avg = total > 0 ? avgNumeric.toFixed(1) : "—";
    return { counts, total, avg, avgNumeric };
  }, [reviews]);

  const totalPages = Math.ceil(filteredReviews.length / ITEMS_PER_PAGE) || 1;

  const paginatedReviews = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredReviews.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredReviews, currentPage]);

  const activeCarouselItem = useMemo(() => {
    if (filteredReviews.length === 0) return null;
    const len = filteredReviews.length;
    const validIdx = ((carouselIndex % len) + len) % len;
    return filteredReviews[validIdx];
  }, [filteredReviews, carouselIndex]);

  const handleNextCarousel = useCallback(() => {
    setCarouselIndex((prev) => prev + 1);
  }, []);

  const handlePrevCarousel = useCallback(() => {
    setCarouselIndex((prev) => prev - 1);
  }, []);

  const filledSummaryStars = Math.round(ratingStats.avgNumeric);

  return (
    <div className="min-h-screen bg-page text-ink-primary pb-20 font-sans">
      {/* Editorial Header */}
      <header className="max-w-7xl mx-auto px-6 md:px-8 pt-12 pb-10 border-b border-hairline">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent-ink tabular-nums">
                03
              </span>
              <span className="w-8 h-px bg-accent" />
              <span className="text-xs text-ink-muted">Traveler log</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-ink-primary font-normal tracking-[-0.02em] leading-[1.08]">
              Guestbook
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              Notes and reflections shared by visitors after traveling through
              Cambodia
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const el = document.getElementById("write-note-form");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="h-10 px-4 rounded-lg bg-accent hover:bg-accent-hover text-dark-surface text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer shrink-0 w-fit"
          >
            <MessageSquare size={16} strokeWidth={1.5} />
            <span>Write a note</span>
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 md:px-8 pt-12 space-y-12">
        {/* Rating Summary Card */}
        <section className="bg-surface border border-hairline rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-5">
            <div className="space-y-1">
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-ink-primary">
                Traveler reflections
              </h2>
              <p className="text-sm text-ink-secondary">
                Read visitor notes below or add your own at the end of the page
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-raised rounded-xl border border-hairline text-center">
              <span className="font-sans text-5xl font-medium text-ink-primary leading-none tabular-nums lining-nums">
                {ratingStats.avg}
              </span>
              <div className="flex items-center justify-center gap-1 my-3">
                {[1, 2, 3, 4, 5].map((idx) => (
                  <Star
                    key={idx}
                    size={18}
                    strokeWidth={1.5}
                    className={
                      idx <= filledSummaryStars
                        ? "fill-accent text-accent"
                        : "text-ink-muted/40"
                    }
                  />
                ))}
              </div>
              <p className="text-sm text-ink-secondary tabular-nums">
                {ratingStats.total}{" "}
                {ratingStats.total === 1 ? "note" : "notes"}
              </p>
            </div>

            <div className="md:col-span-8 space-y-3">
              {[5, 4, 3, 2, 1].map((starNum) => {
                const count = ratingStats.counts[starNum] || 0;
                const pct =
                  ratingStats.total > 0
                    ? Math.round((count / ratingStats.total) * 100)
                    : 0;
                const isSelected =
                  (starNum === 5 && reviewFilter === "5_STARS") ||
                  (starNum !== 5 && reviewFilter === "ALL");

                return (
                  <div
                    key={starNum}
                    className="flex items-center gap-3 text-sm w-full"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setCurrentPage(1);
                        if (starNum === 5) {
                          setReviewFilter((prev) =>
                            prev === "5_STARS" ? "ALL" : "5_STARS",
                          );
                        } else {
                          setReviewFilter("ALL");
                        }
                      }}
                      className="flex items-center gap-1.5 shrink-0 w-12 text-ink-primary font-mono text-xs tabular-nums cursor-pointer hover:text-accent-ink transition-colors duration-150"
                    >
                      <span>{starNum}</span>
                      <Star
                        size={14}
                        strokeWidth={1.5}
                        className="fill-accent text-accent"
                      />
                    </button>

                    <div className="flex-grow bg-raised h-2.5 rounded-full overflow-hidden border border-hairline">
                      <div
                        className={`h-full w-full origin-left transition-transform duration-300 ${
                          starNum === 5 || isSelected
                            ? "bg-accent"
                            : "bg-ink-primary/25"
                        }`}
                        style={{ transform: `scaleX(${pct / 100})` }}
                      />
                    </div>

                    <span className="w-20 text-right font-mono text-xs text-ink-muted tabular-nums shrink-0">
                      {count} · {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-raised border border-hairline">
            <button
              type="button"
              onClick={() => setViewMode("CAROUSEL")}
              className={`h-9 px-3.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer ${
                viewMode === "CAROUSEL"
                  ? "bg-dark-surface text-dark-primary"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              <SlidersHorizontal size={16} strokeWidth={1.5} />
              <span>Spotlight</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("GRID")}
              className={`h-9 px-3.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer ${
                viewMode === "GRID"
                  ? "bg-dark-surface text-dark-primary"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              <LayoutGrid size={16} strokeWidth={1.5} />
              <span>Grid</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-raised border border-hairline">
            <button
              type="button"
              onClick={() => {
                setReviewFilter("ALL");
                setCurrentPage(1);
                setCarouselIndex(0);
              }}
              className={`h-9 px-3.5 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer ${
                reviewFilter === "ALL"
                  ? "bg-dark-surface text-dark-primary"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              All ({reviews.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setReviewFilter("5_STARS");
                setCurrentPage(1);
                setCarouselIndex(0);
              }}
              className={`h-9 px-3.5 rounded-lg text-sm font-medium transition-colors duration-150 cursor-pointer ${
                reviewFilter === "5_STARS"
                  ? "bg-dark-surface text-dark-primary"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              5 stars
            </button>
          </div>
        </div>

        {successToast && (
          <div className="bg-surface border border-positive/30 p-4 rounded-xl text-sm flex items-center gap-3 text-ink-primary">
            <CheckCircle2
              size={18}
              strokeWidth={1.5}
              className="text-positive shrink-0"
            />
            <div>
              <span className="font-medium block">Note published</span>
              <span className="text-xs text-ink-secondary">
                Your entry has been added to the guestbook
              </span>
            </div>
          </div>
        )}

        {loadingNotes ? (
          <div className="py-12 text-center space-y-2">
            <Loader2
              size={22}
              strokeWidth={1.5}
              className="animate-spin text-accent-ink mx-auto"
            />
            <span className="text-sm text-ink-muted block">
              Loading guestbook notes
            </span>
          </div>
        ) : filteredReviews.length === 0 ? (
          <div className="py-12 text-center text-sm text-ink-muted bg-surface rounded-2xl border border-hairline">
            No matching notes found for this filter.
          </div>
        ) : viewMode === "CAROUSEL" && activeCarouselItem ? (
          <div className="bg-surface text-ink-primary border border-hairline rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-hairline pb-5">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-raised border border-hairline flex items-center justify-center font-medium text-ink-primary text-sm shrink-0">
                  {activeCarouselItem.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .substring(0, 2)
                    .toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-base sm:text-lg font-medium text-ink-primary">
                      {activeCarouselItem.name}
                    </h4>
                    {activeCarouselItem.isMyNote && (
                      <span className="text-xs font-mono text-accent-ink bg-raised border border-hairline px-2 py-0.5 rounded-md">
                        You
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted mt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={14} strokeWidth={1.5} />
                      <span>{activeCarouselItem.location}</span>
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={14} strokeWidth={1.5} />
                      <span>{activeCarouselItem.date}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {[...Array(activeCarouselItem.stars)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    strokeWidth={1.5}
                    className="fill-accent text-accent"
                  />
                ))}
              </div>
            </div>

            <p className="text-base sm:text-lg text-ink-primary leading-relaxed">
              {activeCarouselItem.comment}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t border-hairline">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleLikeReview(activeCarouselItem.id)}
                  className={`h-9 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer tabular-nums ${
                    activeCarouselItem.isLiked
                      ? "bg-dark-surface text-dark-primary"
                      : "bg-raised hover:bg-hairline text-ink-secondary"
                  }`}
                >
                  <ThumbsUp size={14} strokeWidth={1.5} />
                  <span>Helpful ({activeCarouselItem.likes || 0})</span>
                </button>

                {activeCarouselItem.isMyNote && (
                  <button
                    type="button"
                    onClick={() => handleDeleteReview(activeCarouselItem.id)}
                    className="h-9 px-3 rounded-lg bg-raised hover:bg-negative/10 text-ink-secondary hover:text-negative border border-hairline text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
                  >
                    <Trash2 size={14} strokeWidth={1.5} />
                    <span>Delete</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevCarousel}
                  className="w-9 h-9 rounded-lg bg-raised hover:bg-hairline border border-hairline flex items-center justify-center text-ink-primary transition-colors duration-150 cursor-pointer"
                  aria-label="Previous note"
                >
                  <ChevronLeft size={16} strokeWidth={1.5} />
                </button>

                <span className="text-xs font-mono text-ink-muted tabular-nums">
                  {String(
                    (((carouselIndex % filteredReviews.length) +
                      filteredReviews.length) %
                      filteredReviews.length) +
                      1,
                  ).padStart(2, "0")}{" "}
                  / {String(filteredReviews.length).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={handleNextCarousel}
                  className="w-9 h-9 rounded-lg bg-raised hover:bg-hairline border border-hairline flex items-center justify-center text-ink-primary transition-colors duration-150 cursor-pointer"
                  aria-label="Next note"
                >
                  <ChevronRight size={16} strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paginatedReviews.map((rev) => {
                const initials = rev.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .substring(0, 2)
                  .toUpperCase();

                return (
                  <article
                    key={rev.id}
                    className="bg-surface text-ink-primary border border-hairline p-6 rounded-xl flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-4">
                      <div className="flex justify-between items-start gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-raised border border-hairline flex items-center justify-center font-medium text-ink-primary text-sm shrink-0">
                            {initials}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-base font-medium text-ink-primary">
                                {rev.name}
                              </h4>
                              {rev.isMyNote && (
                                <span className="text-xs font-mono text-accent-ink bg-raised border border-hairline px-2 py-0.5 rounded-md">
                                  You
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-ink-muted mt-0.5">
                              <MapPin size={14} strokeWidth={1.5} />
                              <span>{rev.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5 shrink-0">
                          {[...Array(rev.stars)].map((_, i) => (
                            <Star
                              key={i}
                              size={14}
                              strokeWidth={1.5}
                              className="fill-accent text-accent"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-hairline text-xs text-ink-muted">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={14} strokeWidth={1.5} />
                        <span>{rev.date}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleLikeReview(rev.id)}
                          className={`h-8 px-3 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer tabular-nums ${
                            rev.isLiked
                              ? "bg-dark-surface text-dark-primary"
                              : "bg-raised hover:bg-hairline text-ink-secondary"
                          }`}
                        >
                          <ThumbsUp size={14} strokeWidth={1.5} />
                          <span>Helpful ({rev.likes || 0})</span>
                        </button>

                        {rev.isMyNote && (
                          <button
                            type="button"
                            onClick={() => handleDeleteReview(rev.id)}
                            title="Delete your note"
                            className="h-8 px-2.5 rounded-lg bg-raised hover:bg-negative/10 text-ink-muted hover:text-negative border border-hairline transition-colors duration-150 cursor-pointer inline-flex items-center gap-1"
                          >
                            <Trash2 size={14} strokeWidth={1.5} />
                            <span className="hidden sm:inline">Delete</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="h-9 px-3.5 rounded-lg border border-hairline-strong bg-surface text-sm font-medium text-ink-primary hover:bg-raised disabled:opacity-40 transition-colors duration-150 cursor-pointer"
                >
                  Previous
                </button>

                <div className="flex items-center gap-1">
                  {[...Array(totalPages)].map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-9 h-9 rounded-lg text-xs font-mono font-medium tabular-nums transition-colors duration-150 cursor-pointer ${
                          currentPage === pageNum
                            ? "bg-dark-surface text-dark-primary"
                            : "bg-surface border border-hairline text-ink-secondary hover:bg-raised"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  className="h-9 px-3.5 rounded-lg border border-hairline-strong bg-surface text-sm font-medium text-ink-primary hover:bg-raised disabled:opacity-40 transition-colors duration-150 cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

        {/* Write a Note Form */}
        <section id="write-note-form" className="pt-8 scroll-mt-24">
          <div className="max-w-2xl mx-auto bg-surface rounded-2xl p-6 sm:p-8 border border-hairline space-y-6">
            <div className="space-y-1.5">
              <h3 className="font-serif text-3xl font-normal text-ink-primary">
                Write a note
              </h3>
              <p className="text-sm text-ink-secondary">
                Share a tip or reflection from your visit to Cambodia
              </p>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-ink-primary mb-1.5 block">
                    Name <span className="text-negative">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Sokun Mai"
                    value={newReview.name}
                    onChange={(e) =>
                      setNewReview({ ...newReview, name: e.target.value })
                    }
                    className="w-full h-10 px-3.5 bg-page border border-hairline-strong rounded-lg focus:border-accent-ink focus:outline-none text-ink-primary text-sm placeholder:text-ink-muted transition-colors duration-150"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-ink-primary mb-1.5 block">
                    Location (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Siem Reap"
                    value={newReview.location}
                    onChange={(e) =>
                      setNewReview({ ...newReview, location: e.target.value })
                    }
                    className="w-full h-10 px-3.5 bg-page border border-hairline-strong rounded-lg focus:border-accent-ink focus:outline-none text-ink-primary text-sm placeholder:text-ink-muted transition-colors duration-150"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-ink-primary mb-2 block">
                  Rating
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((starValue) => {
                      const activeStars =
                        hoverStars !== null ? hoverStars : newReview.stars;
                      return (
                        <button
                          key={starValue}
                          type="button"
                          onClick={() =>
                            setNewReview({ ...newReview, stars: starValue })
                          }
                          onMouseEnter={() => setHoverStars(starValue)}
                          onMouseLeave={() => setHoverStars(null)}
                          className="p-1 cursor-pointer"
                          aria-label={`Rate ${starValue} stars`}
                        >
                          <Star
                            size={18}
                            strokeWidth={1.5}
                            className={
                              starValue <= activeStars
                                ? "text-accent fill-accent"
                                : "text-ink-muted/40"
                            }
                          />
                        </button>
                      );
                    })}
                  </div>

                  <span className="text-xs font-mono text-ink-muted tabular-nums">
                    {(hoverStars !== null ? hoverStars : newReview.stars).toFixed(
                      1,
                    )}{" "}
                    / 5
                  </span>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-ink-primary mb-1.5 block">
                  Note <span className="text-negative">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Write your note"
                  value={newReview.comment}
                  onChange={(e) =>
                    setNewReview({ ...newReview, comment: e.target.value })
                  }
                  className="w-full p-3.5 bg-page border border-hairline-strong rounded-lg focus:border-accent-ink focus:outline-none text-ink-primary text-sm placeholder:text-ink-muted resize-none leading-relaxed transition-colors duration-150"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 bg-accent hover:bg-accent-hover text-dark-surface font-medium text-sm rounded-lg transition-[background-color,transform] duration-150 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      size={16}
                      strokeWidth={1.5}
                      className="animate-spin"
                    />
                    <span>Posting note</span>
                  </>
                ) : (
                  <>
                    <Send size={16} strokeWidth={1.5} />
                    <span>Post note</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
