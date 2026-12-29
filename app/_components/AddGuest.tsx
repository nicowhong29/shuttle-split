"use client";

import { useEffect, useId, useRef, useState } from "react";

interface NewGuest {
  name: string;
  phoneNumber: string;
}

interface AddGuestProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (guest: NewGuest) => void;
}

export default function AddGuest({ isOpen, onClose, onAdd }: AddGuestProps) {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [nameError, setNameError] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (isOpen) {
      if (!dialog.open) {
        previousFocusRef.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
        dialog.showModal();
      }
      nameInputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleDialogClose = () => {
    setName("");
    setPhoneNumber("");
    setNameError(false);
    onClose();

    const previousFocus = previousFocusRef.current;
    previousFocusRef.current = null;
    if (previousFocus) {
      window.requestAnimationFrame(() => {
        if (previousFocus.isConnected) {
          previousFocus.focus();
        }
      });
    }
  };

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      handleDialogClose();
    }
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setNameError(true);
      nameInputRef.current?.focus();
      return;
    }

    onAdd({ name: trimmedName, phoneNumber: phoneNumber.trim() });
    handleClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={handleDialogClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          handleClose();
        }
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-2xl border border-gray-100 bg-white p-0 text-left shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-xs"
    >
      {/* Header Section */}
      <div className="flex items-start justify-between border-b border-gray-100 p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F4ED] text-[#006C4B]">
            {/* User Plus Icon */}
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
              />
            </svg>
          </div>
          <div>
            <h3 id={titleId} className="text-lg font-bold text-gray-900">
              Add Guest Player
            </h3>
            <p id={descriptionId} className="mt-0.5 text-xs text-gray-500">
              Add a drop-in player or walk-in buddy to this session&#39;s
              expense split.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close add guest dialog"
          className="cursor-pointer rounded-lg p-1 text-gray-400 transition-colors hover:text-gray-600"
        >
          <span aria-hidden="true">✕</span>
        </button>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit}>
        <div className="space-y-5 p-6">
          <div>
            <label
              htmlFor="guest-name"
              className="mb-1.5 block text-xs font-bold text-gray-800"
            >
              Guest Name <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center rounded-xl border border-indigo-50 bg-[#F4F7FE] px-3.5 py-3 text-sm text-gray-900">
              <span className="mr-2 text-[#006C4B]" aria-hidden="true">
                🪪
              </span>
              <input
                ref={nameInputRef}
                id="guest-name"
                type="text"
                value={name}
                onChange={(event) => {
                  setName(event.currentTarget.value);
                  setNameError(false);
                }}
                required
                className="w-full bg-transparent font-medium focus:outline-none"
              />
            </div>
            {nameError && (
              <p className="mt-1 text-xs text-red-600" role="alert">
                Enter a guest name.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="guest-phone"
              className="mb-1.5 block text-xs font-bold text-gray-800"
            >
              Contact / WhatsApp{" "}
              <span className="font-normal text-gray-400">(Optional)</span>
            </label>
            <div className="flex items-center rounded-xl border border-indigo-50 bg-[#F4F7FE] px-3.5 py-3 text-sm text-gray-900">
              <span className="mr-2 text-[#006C4B]" aria-hidden="true">
                📞
              </span>
              <input
                id="guest-phone"
                type="tel"
                value={phoneNumber}
                onChange={(event) => setPhoneNumber(event.currentTarget.value)}
                className="w-full bg-transparent font-medium focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-100 bg-gray-50/50 px-6 py-4">
          <button
            type="button"
            onClick={handleClose}
            className="cursor-pointer px-5 py-2.5 text-xs font-semibold text-gray-600 transition-colors hover:text-gray-900"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#003824] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#00281a]"
          >
            Add to Session
          </button>
        </div>
      </form>
    </dialog>
  );
}
