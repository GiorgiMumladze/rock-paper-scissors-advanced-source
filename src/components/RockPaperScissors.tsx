import './RockPaperScissors.css';
import { useState, useEffect } from 'react';
import { IoIosRefresh } from "react-icons/io";
import RockPaperScissorsLogo from '/images/rock-paper-scissors/logo-bonus.svg';
import RockPaperScissorsScissors from '/images/rock-paper-scissors/icon-scissors.svg';
import RockPaperScissorsPaper from '/images/rock-paper-scissors/icon-paper.svg';
import RockPaperScissorsRock from '/images/rock-paper-scissors/icon-rock.svg';
import RockPaperScissorsLizard from '/images/rock-paper-scissors/icon-lizard.svg';
import RockPaperScissorsSpock from '/images/rock-paper-scissors/icon-spock.svg';
import RockPaperScissorsCloseIcon from '/images/rock-paper-scissors/icon-close.svg';
import RockPaperScissorsRules from '/images/rock-paper-scissors/image-rules-bonus.svg';

function RockPaperScissors() {

  const [rulesOpen, setRulesOpen] = useState<boolean>(false);
  const [rockPaperScissorsComputerChoice, setRockPaperScissorsComputerChoice] = useState<string>('');
  const [rockPaperScissorsPlayerChoice, setRockPaperScissorsPlayerChoice] = useState<string>('');
  const [rockPaperScissorsGameOn, setRockPaperScissorsGameOn] = useState<boolean>(false);
  const [rockPaperScissorsWinner, setRockPaperScissorsWinner] = useState<string>('');
  const [rockPaperScissorsScore, setRockPaperScissorsScore] = useState<number>(() => {
    const savedScore = localStorage.getItem('rps-score');
    return savedScore ? JSON.parse(savedScore) : 0;
  }); const choices = ['scissors', 'paper', 'rock', 'lizard', 'spock'];

  const winMap: Record<string, string[]> = {
    scissors: ['paper', 'lizard'],
    paper: ['rock', 'spock'],
    rock: ['scissors', 'lizard'],
    lizard: ['spock', 'paper'],
    spock: ['scissors', 'rock'],
  };

  const RockPaperScissorsFunction = (value: string) => {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    setRockPaperScissorsComputerChoice(computerChoice);
    setRockPaperScissorsPlayerChoice(value);
    setRockPaperScissorsGameOn(true);
    if (value === computerChoice) {
      setRockPaperScissorsWinner('DRAW');
    } else if (winMap[value].includes(computerChoice)) {
      setRockPaperScissorsWinner('YOU WON');
      setRockPaperScissorsScore(prev => prev + 1);
    } else {
      setRockPaperScissorsWinner('YOU LOSE');
      setRockPaperScissorsScore(prev => prev - 1);
    }
  }

  const RockPaperScissorsRestartFunction = () => {
    setRockPaperScissorsComputerChoice('');
    setRockPaperScissorsPlayerChoice('');
    setRockPaperScissorsGameOn(false);
    setRockPaperScissorsWinner('');
  }

  useEffect(() => {
    localStorage.setItem('rps-score', JSON.stringify(rockPaperScissorsScore));
  }, [rockPaperScissorsScore]);

  return (
    <div className='rock-paper-scirssors-wrapper'>
      <div className="rock-paper-scissors-header">
        <img src={RockPaperScissorsLogo} className='rock-paper-scissors-header-logo' />
        <div className="rock-paper-scissors-score-box">
          <div className='rock-paper-scissors-score-box-header'>SCORE <span className='rock-paper-scissors-refresh-score-icon' onClick={
            () => {
              setRockPaperScissorsScore(0);
              localStorage.removeItem('rps-score');
            }
          }><IoIosRefresh /></span></div>
          <div className='rock-paper-scissors-score-box-score'>{rockPaperScissorsScore}</div>
        </div>
      </div>
      {!rockPaperScissorsGameOn ? (
        <div className="rock-paper-scissors-content-wrapper">
          <img onClick={() => {
            RockPaperScissorsFunction('scissors')
          }} className="rock-paper-scissors-content-item-scissors" src={RockPaperScissorsScissors} />
          <img onClick={() => {
            RockPaperScissorsFunction('paper')
          }} className="rock-paper-scissors-content-item-paper" src={RockPaperScissorsPaper} />
          <img onClick={() => {
            RockPaperScissorsFunction('rock')
          }} className="rock-paper-scissors-content-item-rock" src={RockPaperScissorsRock} />
          <img onClick={() => {
            RockPaperScissorsFunction('lizard')
          }} className="rock-paper-scissors-content-item-lizard" src={RockPaperScissorsLizard} />
          <img onClick={() => {
            RockPaperScissorsFunction('spock')
          }} className="rock-paper-scissors-content-item-spock" src={RockPaperScissorsSpock} />
        </div>
      ) : (
        <div className='rock-paper-scissors-playing-wrapper'>
          <div className="rock-paper-scissors-playing-wrapper-left-side">
            <div className="rock-paper-scissors-you-picked">YOU PICKED</div>
            <img style={{
              boxShadow: rockPaperScissorsWinner === 'YOU WON' ? ' 0 0 0 50px rgba(255, 255, 255, 0.08), 0 0 0 100px rgba(255, 255, 255, 0.04), 0 0 0 150px rgba(255, 255, 255, 0.02)' : ''
            }} className={`rock-paper-scissors-playing-item-player rock-paper-scissors-${rockPaperScissorsPlayerChoice}`} src={`images/rock-paper-scissors/icon-${rockPaperScissorsPlayerChoice}.svg`} />
          </div>

          <div className="rock-paper-scissors-playing-wrapper-middle-side">
            <div className="rock-paper-scissors-game-result">{rockPaperScissorsWinner}</div>
            <div className="rock-paper-scissors-play-again-button" onClick={RockPaperScissorsRestartFunction}>PLAY AGAIN</div>
          </div>

          <div className="rock-paper-scissors-playing-wrapper-right-side">
            <div className="rock-paper-scissors-the-house-picked">THE HOUSE PICKED</div>
            <img style={{
              boxShadow: rockPaperScissorsWinner === 'YOU LOSE' ? ' 0 0 0 50px rgba(255, 255, 255, 0.08), 0 0 0 100px rgba(255, 255, 255, 0.04), 0 0 0 150px rgba(255, 255, 255, 0.02)' : ''
            }} className={`rock-paper-scissors-playing-item-computer rock-paper-scissors-${rockPaperScissorsComputerChoice}`} src={`images/rock-paper-scissors/icon-${rockPaperScissorsComputerChoice}.svg`} />
          </div>
        </div>
      )}
      <div className="rock-paper-scissors-rules-side">
        <div className="rock-paper-scissors-rules-button" onClick={
          () => setRulesOpen(!rulesOpen)
        }>RULES</div>
      </div>
      {
        rulesOpen &&
        <div className="rock-paper-scissors-rules-container">
          <div className="rock-paper-scissors-rules-container-header">
            <div className='rock-paper-scissors-rules-container-header-name'>RULES</div>
            <img className='rock-paper-scissors-rules-container-header-close-button' src={RockPaperScissorsCloseIcon} onClick={
              () => setRulesOpen(!rulesOpen)
            } />
          </div>

          <img className='rock-paper-scissors-rules-image' src={RockPaperScissorsRules} />
        </div>
      }
    </div>
  )
}

export default RockPaperScissors;