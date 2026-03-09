import "./App.css";

function App() {
  return (
    <div className="pageWrapper">
      <div className="cardsWrapper">
        <div className="result">
          <h2>Your Result</h2>
          <div className="circle">
            <strong>76</strong>
            <p>of 100</p>
          </div>
          <h3>Great</h3>

          <p>
            You scored higher than 65% of the people who have taken these tests.
          </p>
        </div>
        <div className="summary">
          <h2>Summary</h2>
          <div className="scoresContainer">
            <div className="scoreTitle">
              <img src="" alt="" />
              <p>Reaction</p>
            </div>
            <div className="finalScore">
              <p>
                <b>80</b>/100
              </p>
            </div>
          </div>

          <div className="scoresContainer">
            <div className="scoreTitle">
              <img src="" alt="" />
              <p>Reaction</p>
            </div>
            <div className="finalScore">
              <p>
                <b>80</b>/100
              </p>
            </div>
          </div>

          <div className="scoresContainer">
            <div className="scoreTitle">
              <img src="" alt="" />
              <p>Reaction</p>
            </div>
            <div className="finalScore">
              <p>
                <b>80</b>/100
              </p>
            </div>
          </div>

          <div className="scoresContainer">
            <div className="scoreTitle">
              <img src="" alt="" />
              <p>Reaction</p>
            </div>
            <div className="finalScore">
              <p>
                <b>80</b>/100
              </p>
            </div>
          </div>
          <button>Continue</button>
        </div>
      </div>
    </div>
  );
}

export default App;
