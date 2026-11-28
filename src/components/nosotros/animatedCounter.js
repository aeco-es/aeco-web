import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function AnimatedCounter({ start, end, duration }) {
  const { ref, inView } = useInView({
    triggerOnce: false, // Se anima cada vez que entra en vista
    threshold: 0.5,
  });

  return (
    <div ref={ref}>
      {inView ? (
        <CountUp start={start} end={end} duration={duration} />
      ) : (
        start
      )}
    </div>
  );
}