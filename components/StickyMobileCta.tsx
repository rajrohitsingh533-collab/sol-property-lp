'use client';

import { useEffect, useState } from 'react';
import { useEnquiryModal } from './EnquiryModalProvider';

export default function StickyMobileCta() {
  const { openModal } = useEnquiryModal();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 px-4 pb-4 md:hidden transition-all duration-300 ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={openModal}
        className="btn-primary w-full shadow-lg shadow-charcoal/15"
      >
        Enquire Now
      </button>
    </div>
  );
}
