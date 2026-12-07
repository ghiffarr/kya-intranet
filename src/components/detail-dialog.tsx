"use client";
import { useId, useRef } from "react";
import { X, ArrowUpRight } from "lucide-react";
export function DetailDialog({
  title,
  children,
  label,
  className = "text-button",
}: {
  title: string;
  children: React.ReactNode;
  label: string;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <>
      <button className={className} onClick={() => dialog.current?.showModal()}>
        {label}
        <ArrowUpRight size={16} />
      </button>
      <dialog
        ref={dialog}
        className="detail-dialog"
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-heading">
          <span className="eyebrow">STUDIO PREVIEW</span>
          <button
            className="icon-button"
            aria-label="Close dialog"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        <h2 id={titleId}>{title}</h2>
        {children}
        <form method="dialog">
          <button className="secondary-button">Close</button>
        </form>
      </dialog>
    </>
  );
}
