import { useState, useRef, useEffect } from "react";
import "./App.css";
import Die from "./Die";
import { nanoid } from "nanoid";
import ReactConfetti from "react-confetti";

function App() {
	function generateAllNewDice() {
		const randomNums = [];
		for (let i = 0; i < 10; i++) {
			randomNums.push(Math.ceil(Math.random() * 6));
		}
    const dice = randomNums.map((num) => ({ value: num, isHeld: false, id: nanoid() }));
    return dice
	}
  
  const [dice, setDice] = useState(() => generateAllNewDice());

  function handleReroll (){
    gameWon ? setDice(generateAllNewDice()) :
    setDice(prevDice => prevDice.map((die) => {
      if(!die.isHeld){
        return { ...die, value: Math.ceil(Math.random() * 6) };
      }
      return die
    }))
  }

  function hold (id){
    setDice((prevDice) => prevDice.map((die) => {
      if(id === die.id){
        return {...die, isHeld: !die.isHeld}
      }

      return die
    }))
  }

  const gameWon = dice.every(die => die.isHeld && dice.every(die => die.value === dice[0].value))

  const buttonRef = useRef(null);

  useEffect(() => {
		if (gameWon) {
			buttonRef.current.focus();
		}
	}, [gameWon]);

	return (
		<main>
			{gameWon && <ReactConfetti />}
			<div aria-live="polite" className="sr-only">
				{gameWon && (
					<p>Congratulations! You won! Press "New Game" to start again.</p>
				)}
			</div>
			<h1 className="title">Tenzies</h1>
			<p className="instructions">
				Roll until all dice are the same. Click each die to freeze it at its
				current value between rolls.
			</p>
			<div className="container">
				{dice.map((die) => (
					<Die
						key={die.id}
						id={die.id}
						value={die.value}
						isHeld={die.isHeld}
						hold={() => hold(die.id)}
					/>
				))}
			</div>
			<button className="roll" onClick={handleReroll} ref={buttonRef}>
				{gameWon ? "New Game" : "Roll"}
			</button>
		</main>
	);
}

export default App;