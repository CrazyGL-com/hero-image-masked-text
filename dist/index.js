import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroReady, } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
/* ─────────────────────────────────────────────────────────────────────────
   Image Masked Text — a polished kinetic typography effect.

   The original effect uses `background-clip: text` to fill a heading with
   an image. The text is rendered with `color: transparent` (or the
   `-webkit-text-fill-color: transparent` shim) so the `background-image`
   shows through only inside the glyph silhouette. Surrounding area shows
   the backdrop.

   Image-fit semantics:
     • cover   → `background-size: cover`
     • contain → `background-size: contain`
     • percent → `background-size: var(--p)% var(--p)%`
   Anchor is positioned via `background-position: <x>% <y>%`.

   No video here — `background-clip: text` works with images / gradients
   but not media elements. The companion hero `text-video-mask` covers
   the video case via an SVG mask overlay.
   ───────────────────────────────────────────────────────────────────── */
const WEIGHT_NAMES = {
    '100': '100', '200': '200', '300': '300', '400': '400', '500': '500',
    '600': '600', '700': '700', '800': '800', '900': '900',
};
function makeClickHandler(prop) {
    return (e) => {
        if (typeof prop === 'function') {
            e.preventDefault();
            prop(e);
            return;
        }
        if (typeof prop === 'string' && prop.length > 0) {
            e.preventDefault();
            if (typeof window !== 'undefined')
                window.location.href = prop;
        }
    };
}
function ImageMaskedTextHero(props) {
    const { heading = 'Masked Text', subheading = '', ctaLabel = '', onCTAClick = '', image = '', imageFit = 'cover', imagePercent = 102, imageOffsetX = 50, imageOffsetY = 50, fallbackTextColor = '#0c0c10', textAlign = 'center', fontSize = 260, letterSpacing = -0.02, lineHeight = 0.95, headingFontFamily = 'Inter', headingFontWeight = '900', transparentBackground = false, bgColor = '#f4ede0', vignetteStrength = 0.2, } = props;
    const headingText = typeof heading === 'string' ? heading : 'Masked Text';
    const subText = String(subheading || '').trim();
    const ctaText = String(ctaLabel || '').trim();
    const showCta = ctaText.length > 0;
    const ctaHandler = React.useMemo(() => makeClickHandler(onCTAClick), [onCTAClick]);
    const weight = WEIGHT_NAMES[String(headingFontWeight)] ?? '900';
    useHeroReady(props);
    React.useEffect(() => {
        if (!headingFontFamily || headingFontFamily === 'Inherit')
            return;
        try {
            loadGoogleFont(headingFontFamily, {
                weights: ['400', '500', '600', '700', '800', '900'],
            });
        }
        catch { /* non-fatal */ }
    }, [headingFontFamily]);
    const imgUrl = String(image || '').trim();
    const hasImage = imgUrl.length > 0;
    const bgSize = imageFit === 'cover'
        ? 'cover'
        : imageFit === 'contain'
            ? 'contain'
            : `${Math.max(10, Number(imagePercent) || 100)}% auto`;
    const bgPos = `${Math.max(0, Math.min(100, Number(imageOffsetX) || 50))}% ${Math.max(0, Math.min(100, Number(imageOffsetY) || 50))}%`;
    const fallbackFontStack = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    const resolvedFontStack = headingFontFamily && headingFontFamily !== 'Inherit'
        ? `"${headingFontFamily}", ${fallbackFontStack}`
        : `var(--crazygl-font-heading, inherit), ${fallbackFontStack}`;
    const baseHeading = {
        fontFamily: resolvedFontStack,
        fontSize: `${Math.max(12, Number(fontSize) || 260)}px`,
        fontWeight: weight,
        letterSpacing: `${Number(letterSpacing) || 0}em`,
        lineHeight: Number(lineHeight) || 0.95,
        textAlign,
        margin: 0,
        // Horizontal padding gives glyph overhang + negative letter-spacing
        // room so the leftmost/rightmost characters aren't sheared off by
        // the heading's content-box edge (background-clip: text only fills
        // what's inside that box).
        padding: '0 0.1em',
        whiteSpace: 'pre-wrap',
        // Long single words must break rather than overflow the container,
        // which would then be cropped by the stage's `overflow: hidden`.
        overflowWrap: 'break-word',
        wordBreak: 'break-word',
        hyphens: 'auto',
    };
    const headingStyle = hasImage
        ? {
            ...baseHeading,
            backgroundImage: `url("${imgUrl.replace(/"/g, '\\"')}")`,
            backgroundSize: bgSize,
            backgroundPosition: bgPos,
            backgroundRepeat: 'no-repeat',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            WebkitTextFillColor: 'transparent',
        }
        : {
            ...baseHeading,
            color: fallbackTextColor,
        };
    const stageVars = {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ['--cgl-imt-vignette']: vignetteStrength,
    };
    const stageStyle = transparentBackground
        ? { background: 'transparent' }
        : { background: bgColor };
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { ...stageStyle, ...stageVars }, children: !transparentBackground ? (_jsx("div", { className: "crazygl-imt-vignette", "aria-hidden": "true" })) : null }), _jsx("crazygl-content", { children: _jsxs("div", { className: "crazygl-imt-content", style: { textAlign }, children: [_jsx("crazygl-heading", { class: "crazygl-imt-heading", role: "heading", "aria-level": 1, style: headingStyle, children: headingText }), subText ? (_jsx("crazygl-subheading", { class: "crazygl-imt-sub", children: subText })) : null, showCta ? (_jsxs("button", { type: "button", className: "crazygl-imt-cta", onClick: ctaHandler, children: [_jsx("span", { children: ctaText }), _jsx("span", { "aria-hidden": "true", className: "crazygl-imt-cta-arrow", children: "\u2192" })] })) : null] }) })] }));
}
export default function ImageMaskedText(props) {
    return _jsx(CrazyGLWrapper, { hero: ImageMaskedTextHero, metadata: metadata, ...props });
}
export { metadata };
