import { useDispatch } from "react-redux";
import { notify } from "../../store/notesSlice";
import style from "./Contacts.module.css";

const EMAIL = "support@example.com"; 

const faq = [
  [
    "Як додати місто?",
    "Введіть назву в пошуку на головній сторінці та натисніть на лупу.",
  ],
  ["Як зберегти місто в обране?", "Натисніть на сердечко на картці міста."],
  ["Звідки дані про погоду?", "Із сервісу OpenWeather."],
];

export default function Contacts() {
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, message } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    const subject = encodeURIComponent(`Повідомлення від ${name}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(message)}`;
    dispatch(notify("Відкриваємо вашу поштову програму."));
  };

  return (
    <main className={style.page}>
      <h1>Contacts</h1>
      <p>Маєте запитання чи ідею? Напишіть нам.</p>

      <div className={style.grid}>
        <section className={style.box}>
          <h2>Наші контакти</h2>
          <p>
            Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <p>
            Телефон: <a href="tel:+380000000000">+38 000 000 00 00</a>
          </p>
          <p>Місто: Рівне</p>
        </section>

        <form className={style.box} onSubmit={handleSubmit}>
          <h2>Напишіть нам</h2>
          <input
            name="name"
            placeholder="Ваше ім’я"
            aria-label="Ваше ім’я"
            required
          />
          <textarea
            name="message"
            placeholder="Повідомлення"
            aria-label="Повідомлення"
            rows="4"
            required
          />
          <button type="submit">Створити лист</button>
        </form>
      </div>

      <h2>Часті запитання</h2>
      {faq.map(([question, answer]) => (
        <details key={question} className={style.faq}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </main>
  );
}
