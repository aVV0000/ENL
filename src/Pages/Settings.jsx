import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Back_button from '../Elements_page/Back_button.jsx';
import NavigaTionButton from '../Elements_page/NavigaTionButton.jsx';
import { loadData, saveData } from '../api';
import '../Styles/Settings.css';

export default function Settings() {
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [goal, setGoal] = useState('20');
    const [message, setMessage] = useState('');
    const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        loadData()
            .then((d) => {
                setData(d);
                setGoal(String(d.stats?.goal || 20));
            })
            .catch(() => setMessage('Войдите в аккаунт'));
    }, []);

    function chooseTheme(t) {
        setTheme(t);
        localStorage.setItem('theme', t);
        document.documentElement.setAttribute('data-theme', t);
    }

    async function saveGoal() {
        const n = Math.round(Number(goal));
        if (!data || !n || n < 1 || n > 1000) {
            setMessage('Введите число от 1 до 1000');
            return;
        }
        const next = { ...data, stats: { ...(data.stats || {}), goal: n } };
        try {
            await saveData(next);
            setData(next);
            setMessage('Сохранено');
        } catch {
            setMessage('Не удалось сохранить');
        }
    }

    function logout() {
        localStorage.removeItem('token');
        navigate('/');
    }

    return (
        <div className="Settings">
            <NavigaTionButton />
            <h1>Настройки</h1>

            <div className="settings_box">
                <label>Изображение</label>
                <div className="theme_switch">
                    <button
                        className={theme === 'dark' ? 'study_btn theme_on' : 'study_btn'}
                        onClick={() => chooseTheme('dark')}
                    >
                        Тёмная
                    </button>
                    <button
                        className={theme === 'light' ? 'study_btn theme_on' : 'study_btn'}
                        onClick={() => chooseTheme('light')}
                    >
                        Светлая
                    </button>
                </div>

                <label>Цель слов на день</label>
                <input
                    type="number"
                    min="1"
                    max="1000"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                />
                <button className="study_btn" onClick={saveGoal}>Сохранить</button>
                <button className="study_btn" onClick={logout}>Выйти из аккаунта</button>
                <p>{message}</p>
            </div>

            <Back_button />
        </div>
    );
}