import { useEffect, useRef, useState } from 'react';

/**
 * Image with a shimmer skeleton behind it. The placeholder layer fades out
 * once the bitmap is decoded, so lazy sections never pop in blank.
 * fade=false for images whose opacity is CSS/GSAP-owned (sticky scrolly).
 */
export default function SkImg({
  className = '',
  wrapClassName = 'skel-wrap',
  fade = true,
  fbSeed,
  src,
  alt = '',
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);
  const [dead, setDead] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src]);

  const onLoad = () => setLoaded(true);
  const onError = (e) => {
    const el = e.currentTarget;
    if (fbSeed && !el.dataset.fbk) {
      el.dataset.fbk = '1';
      el.src = `https://picsum.photos/seed/${fbSeed}/600/750`;
      return;
    }
    setDead(true);
    setLoaded(true);
  };

  return (
    <span className={`${wrapClassName}${loaded ? ' is-in' : ''}${dead ? ' is-dead' : ''}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={onLoad}
        onError={onError}
        decoding="async"
        className={`${fade ? 'sk-img ' : ''}${loaded ? 'is-in ' : ''}${className}`.trim()}
        {...rest}
      />
    </span>
  );
}
