import "./App.css";

function App() {
  return (
    <div className="flex flex-col gap-2">
      <form
        method="post"
        action="https://questions.greatfrontend.com/api/questions/contact-form"
        className="form-container"
      >
        <label htmlFor="name">Name</label>
        <input id="name" type="text" name="name" required />

        <label htmlFor="email">Email</label>
        <input id="email" type="email" name="email" required />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
