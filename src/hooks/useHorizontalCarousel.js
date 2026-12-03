import { useCallback, useEffect, useRef } from "react";

export default function useHorizontalCarousel(interval = 4500) {
  const trackRef = useRef(null);
  const pausedRef = useRef(false);

  const move = useCallback(direction => {
    const track = trackRef.current;
    const firstSlide = track?.firstElementChild;
    if (!track || !firstSlide) return;

    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const step = firstSlide.getBoundingClientRect().width + gap;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (direction > 0 && track.scrollLeft >= maxScroll - 2) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction < 0 && track.scrollLeft <= 2) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      track.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!pausedRef.current) move(1);
    }, interval);
    return () => window.clearInterval(timer);
  }, [interval, move]);

  const interactionProps = {
    onMouseEnter: () => { pausedRef.current = true; },
    onMouseLeave: () => { pausedRef.current = false; },
    onFocusCapture: () => { pausedRef.current = true; },
    onBlurCapture: event => {
      if (!event.currentTarget.contains(event.relatedTarget)) pausedRef.current = false;
    },
  };

  return { trackRef, move, interactionProps };
}
