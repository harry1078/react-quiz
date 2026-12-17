function StartScreen({ numQuestions, onClick }) {
  return (
    <div className="start">
      <h2>Welcome to The React Quiz!</h2>
      <h3>{numQuestions} questions to test your react mastery</h3>
      <button className="btn btn-ui" onClick={onClick}>
        Let's Start
      </button>
    </div>
  );
}

export default StartScreen;
