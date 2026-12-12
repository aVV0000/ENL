import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Styles/Menu.css';
import '../index.css';
import NavigaTionButton from '../Elements_page/NavigaTionButton.jsx';
import { loadData, saveData } from '../api';

const DEFAULT_GOAL = 20;
const dayKey = (d) => d.toLocaleDateString('sv-SE');

function calcStats(data) {
  const items = data?.items || [];
  const days = data?.stats?.days || {};
  const now = new Date();

  const total = items.filter((i) => i.learned && !i.deleted).length;

  let month = 0;
  for (let n = 0; n < 30; n++) {
    const d = new Date(now);
    d.setDate(d.getDate() - n);
    const day = days[dayKey(d)];
    if (day) month += (day.learned || 0) - (day.forgotten || 0);
  }

  const today = days[dayKey(now)]?.answers || 0;

  let streak = 0;
  const cursor = new Date(now);
  if (!today) cursor.setDate(cursor.getDate() - 1);
  while ((days[dayKey(cursor)]?.answers || 0) > 0) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  const goal = data?.stats?.goal || DEFAULT_GOAL;

  return { total, month, today, streak, goal };
}

function Menu() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState('');

  useEffect(() => {
    if (localStorage.getItem('token')) {
      loadData().then(setData).catch(() => {});
    }
  }, []);

  const s = calcStats(data);

  function startEditGoal() {
    if (!data) return;
    setGoalInput(String(s.goal));
    setEditingGoal(true);
  }

  async function saveGoal() {
    setEditingGoal(false);
    const n = Math.round(Number(goalInput));
    if (!n || n < 1 || n > 1000 || n === s.goal) return;
    const next = { ...data, stats: { ...(data.stats || {}), goal: n } };
    setData(next);
    try {
      await saveData(next);
    } catch {}
  }

  return (
    <div className="main_menu">
      <NavigaTionButton />

      <button className="Sing" onClick={() => navigate(localStorage.getItem('token') ? '/Account' : '/Sing')}>sing up</button>
      <div className="achievements">
        <h1>Your achievements</h1>
      </div>
      <div className='line'></div>
      <div className='achievements_text'>
        <p>You know <span className="new_words_time"> {s.month} </span> more words than you did a month ago </p>
        <br />
        <p>A total of <span className='new_words_time_all'> {s.total} </span>new words have been learned</p>
        <br />
        <p>You’ve kept the streak going for <span className='fire'>{s.streak}</span>days now</p>
        <div className='goal'>
          <h2>
            your daily word count goal{' '}
            {editingGoal ? (
              <span className='day'>
                ({s.today}/
                <input
                  className='goal_input'
                  type='number'
                  min='1'
                  max='1000'
                  autoFocus
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  onBlur={saveGoal}
                  onKeyDown={(e) => e.key === 'Enter' && e.target.blur()}
                />
                )
              </span>
            ) : (
              <span className='day goal_edit' onClick={startEditGoal} title='Нажмите, чтобы изменить цель'>
                ({s.today}/{s.goal})
              </span>
            )}
          </h2>
        </div>

        <button className='start_learning' onClick={() => navigate('/' + (localStorage.getItem('lastStudy') || 'Words'))}>
          start learning
        </button>
      </div>
    </div>
  );
}

export default Menu;