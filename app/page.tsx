'use client';

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Home() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [customMinutes, setCustomMinutes] = useState(25);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (minutes > 0) {
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          setIsActive(false);
          setShowAlert(true);
          if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
          new Notification('🍅 Pomodoro Complete!', {
            body: 'Time\'s up! Time for a well-deserved break! 🎉',
            icon: '/relogio.png'
          });
          }
        }
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      if (interval) clearInterval(interval);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, seconds, minutes]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      const timeString = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
      
      if (isActive) {
        document.title = `${timeString}`;
      } else if (minutes === 0 && seconds === 0) {
        document.title = `time's up! 🎉`;
      } 
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.title = 'cute pomodoro timer ⏲️';
      }
    };
  }, [minutes, seconds, isActive]);

  const handleStart = () => {
    setIsActive(!isActive);
    setShowAlert(false); 
  };

  const handleReset = () => {
    setIsActive(false);
    setMinutes(customMinutes);
    setSeconds(0);
    setShowAlert(false); 
  };

  const handleCustomTime = (newMinutes: number) => {
    setCustomMinutes(newMinutes);
    setMinutes(newMinutes);
    setSeconds(0);
    setIsActive(false);
  };

  return (
    <>
      {showAlert && (
        <div className="timer-alert-overlay" onClick={handleReset}>
          <div className="timer-alert">
            <div className="alert-content">
              <div className="alert-icon">🎉</div>
              <h2 className="alert-title">it&apos;s time!</h2>
              <p className="alert-message">
                your focus time is over! 🍅<br />
                time for a well-deserved break! ✨
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Floating doodles */}
      <div className="floating-doodles">
        <Image
          src="/caneca.png"
          alt="Cup"
          width={100}
          height={100}
          className="doodle doodle-1"
        />
        <Image
          src="/dindin.png"
          alt="Money"
          width={100}
          height={100}
          className="doodle doodle-2"
        />
        <Image
          src="/lampada.png"
          alt="Lamp"
          width={100}
          height={100}
          className="doodle doodle-3"
        />
        <Image
          src="/planner.png"
          alt="Planner"
          width={100}
          height={100}
          className="doodle doodle-4"
        />
        <Image
          src="/relogio.png"
          alt="Clock"
          width={100}
          height={100}
          className="doodle doodle-5"
        />
      </div>

      <main className="main-container">
        <div className="app-title">THE POMODORO TIMER</div>
        
        <div className="session-info">
          NO MUSIC ✨ {customMinutes} MINUTES STUDY SESSION
        </div>
        
        <div className="timer-container">
          <div className="timer-display">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>
        
        <div className="timer-settings-div">
          <div className="timer-controls">
            <button 
              className="timer-button primary"
              onClick={handleStart}
            >
              {isActive ? 'pause timer' : 'start timer'}
            </button>
            <button 
              className="timer-button secondary"
              onClick={handleReset}
            >
              reset
            </button>
          </div>
          <div className="time-settings">
            <p>custom time</p>
            <div className="time-buttons">
              {[1, 5, 15, 25, 30, 45, 60].map((time) => (
                <button
                  key={time}
                  className={`time-button ${customMinutes === time ? 'active' : ''}`}
                  onClick={() => handleCustomTime(time)}
                >
                  {time}min
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{
              width: `${((customMinutes * 60 - minutes * 60 - seconds) / (customMinutes * 60)) * 100}%`
            }}
          />
        </div>
      </main>
    </>
  );
}
