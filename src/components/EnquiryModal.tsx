"use client";

import { useEffect, useRef, useState } from "react";
import { EnquiryForm } from "./EnquiryForm";
import { Icon } from "./Icon";

/**
 * Opens the enquiry form in a pop-up when a visitor clicks an admission
 * button or link (any link to #admission outside the footer). Without
 * JavaScript those links still scroll to the form on the page.
 */
export function EnquiryModal(props: {
  schoolName: string;
  phone: string;
  whatsapp: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        'a[href="#admission"]',
      );
      if (!link || link.closest("footer")) return;
      event.preventDefault();
      setOpen(true);
      dialogRef.current?.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enquiry-modal-title"
      onClose={() => setOpen(false)}
      onClick={(event) => {
        // A click on the dimmed backdrop lands on the dialog itself.
        if (event.target === event.currentTarget) close();
      }}
      className="m-auto max-h-[92dvh] w-[min(640px,calc(100vw-24px))] overflow-y-auto rounded-xl border border-line bg-white p-[clamp(20px,3.2vw,36px)] text-ink backdrop:bg-midnight/70"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 id="enquiry-modal-title" className="text-[26px]">
            Admission enquiry
          </h2>
          <p className="text-muted">
            The school office will contact you. No fee, no obligation.
          </p>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line hover:bg-butter"
        >
          <Icon name="close" />
        </button>
      </div>
      {open && <EnquiryForm {...props} />}
    </dialog>
  );
}
