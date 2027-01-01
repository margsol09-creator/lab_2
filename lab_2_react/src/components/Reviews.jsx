import { useEffect, useState } from 'react';

const VARIANT = 15;
const COMMENTS_URL = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`;

function Reviews() {
  const [comments, setComments] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const controller = new AbortController();

    async function loadComments() {
      try {
        const response = await fetch(COMMENTS_URL, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`Код відповіді ${response.status}`);
        }
        setComments(await response.json());
        setStatus('ready');
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Помилка завантаження коментарів:', error);
          setStatus('error');
        }
      }
    }

    loadComments();
    return () => controller.abort();
  }, []);

  return (
    <section id="reviews" className="md:col-span-2">
      <h2 className="font-serif text-2xl font-bold text-indigo-950 dark:text-indigo-200">
        Відгуки роботодавців
      </h2>
      <p className="mt-1 text-slate-600 dark:text-slate-400">
        Вигадані коментарі з навчального сервісу JSONPlaceholder
      </p>
      {status === 'loading' && <p className="mt-4">Завантаження…</p>}
      {status === 'error' && (
        <p className="mt-4">Не вдалося завантажити відгуки. Оновіть сторінку.</p>
      )}
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {comments.map((comment) => (
          <li
            key={comment.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-md dark:border-slate-700 dark:bg-slate-800"
          >
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {comment.name}
            </h3>
            <p className="text-slate-600 dark:text-slate-400">{comment.email}</p>
            <p className="mt-2">{comment.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Reviews;
