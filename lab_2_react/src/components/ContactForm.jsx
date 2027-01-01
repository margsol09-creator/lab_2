import { useEffect, useRef, useState } from 'react';

const FORM_ACTION = 'https://formspree.io/f/maejkzrw';
const DELAY = 60000; // 1 хвилина
const CLOSED_KEY = 'feedbackClosed';

const fieldStyle =
  'mt-1 mb-3 block w-full rounded-lg border border-slate-400 bg-white px-3 py-2 dark:bg-slate-900';

function Modal({ onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="feedback-title"
      className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-xl bg-white p-6 text-slate-800 shadow-xl backdrop:bg-black/60 dark:bg-slate-800 dark:text-slate-100"
    >
      <h2 id="feedback-title" className="mb-4 font-serif text-2xl font-bold">
        Зворотний зв’язок
      </h2>
      <form action={FORM_ACTION} method="POST">
        <label>
          Ім’я
          <input name="name" type="text" autoComplete="name" required className={fieldStyle} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required className={fieldStyle} />
        </label>
        <label>
          Номер телефону
          <input name="phone" type="tel" autoComplete="tel" className={fieldStyle} />
        </label>
        <label>
          Повідомлення
          <textarea name="message" rows="4" required className={fieldStyle} />
        </label>
        <div className="flex gap-3">
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800"
          >
            Надіслати
          </button>
          <button
            type="button"
            onClick={() => dialogRef.current.close()}
            className="cursor-pointer rounded-lg border border-slate-400 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700"
          >
            Закрити
          </button>
        </div>
      </form>
    </dialog>
  );
}

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(CLOSED_KEY) === 'true') {
      return undefined;
    }
    const timer = setTimeout(() => setIsOpen(true), DELAY);
    return () => clearTimeout(timer);
  }, []);

  function handleClose() {
    sessionStorage.setItem(CLOSED_KEY, 'true');
    setIsOpen(false);
  }

  return isOpen && <Modal onClose={handleClose} />;
}

export default ContactForm;
