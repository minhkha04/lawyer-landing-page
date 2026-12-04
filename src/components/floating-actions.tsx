"use client";

import { useEffect, useState } from "react";

export function FloatingActions() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function goToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  }

  return <>
    <div className="floating-contact">
      <div id="contact-channels" className="contact-popover" role="group" aria-label="Kênh liên hệ đang chờ cập nhật" hidden={!open}>
        <p>Liên kết chính thức sẽ được cập nhật sau.</p>
        <div className="contact-channels">
          <button className="social-choice facebook-choice" type="button" disabled aria-label="Facebook, chưa có liên kết" title="Facebook: chưa có liên kết"><span aria-hidden="true">f</span></button>
          <button className="social-choice zalo-choice" type="button" disabled aria-label="Zalo, chưa có liên kết" title="Zalo: chưa có liên kết"><span aria-hidden="true">Zalo</span></button>
        </div>
      </div>
      <button className="floating-button" type="button" aria-expanded={open} aria-controls="contact-channels" onClick={() => setOpen(value => !value)}>{open ? "Đóng liên hệ" : "Liên hệ"}</button>
    </div>
    <button className="floating-button back-to-top" type="button" onClick={goToTop}>Lên đầu trang</button>
  </>;
}
