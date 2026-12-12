import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Styles/Menu.css';
import '../index.css';
import NavigaTionButton from '../Elements_page/NavigaTionButton.jsx';
import { loadData } from '../api';

const DAILY_GOAL = 20;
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

  return { total, month, today, streak };
}

function Menu() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    if (localStorage.getItem('token')) {
      loadData().then(setData).catch(() => {});
    }
  }, []);

  const s = calcStats(data);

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
          <h2>your daily word count goal <span className='day'> ({s.today}/{DAILY_GOAL}) </span></h2>
        </div>
      </div>
    </div>
  );
}

export default Menu;