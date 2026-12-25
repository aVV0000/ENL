import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadData, saveData } from '../api';
import Back_button from './Back_button.jsx';
import NavigaTionButton from '../Elements_page/NavigaTionButton.jsx';
import '../Styles/DeckList.css';
import '../Styles/Plus.css';
import '../Styles/PageTop.css';

const SECTIONS = [
    { value: 'Words', name: 'Слова' },
    { value: 'Speak', name: 'Разговорный' },
    { value: 'Rules', name: 'Правила' },
];

const [targetPage, setTargetPage] = useState(page);

export default function DeckList({ page }) {
    const [data, setData] = useState({ items: [], decks: [] });
    const [search, setSearch] = useState('');
    const [editDeck, setEditDeck] = useState(null);
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const pressTimer = useRef(null);
    const longPressed = useRef(false);

    useEffect(() => {
        localStorage.setItem('lastStudy', page);
    }, [page]);

    useEffect(() => {
        loadData().then(setData).catch(() => {});
    }, []);

    const decks = data.decks
        .filter((d) => d.page === page)
        .filter((d) => d.name.toLowerCase().includes(search.trim().toLowerCase()));

function openEdit(d) {
    setEditDeck(d);
    setName(d.name);
    setTargetPage(d.page);
    setMessage('');
}

    function startPress(d) {
        longPressed.current = false;
        pressTimer.current = setTimeout(() => {
            longPressed.current = true;
            openEdit(d);
        }, 500);
    }

    function endPress() {
        clearTimeout(pressTimer.current);
    }

    function handleClick(d) {
        if (longPressed.current) {
            longPressed.current = false;
            return;
        }
        navigate(`/Deck/${d.id}`);
    }

    async function save(updated) {
        try {
            await saveData(updated);
            setData(updated);
            return true;
        } catch {
            setMessage('Не удалось сохранить');
            return false;
        }
    }

    async function handleRename() {
        const n = name.trim();
        if (!n) {
            setMessage('Введите название');
            return;
        }
        const exists = data.decks.some(
            (d) => d.page === page && d.id !== editDeck.id && d.name.toLowerCase() === n.toLowerCase()
        );
        if (exists) {
            setMessage('Стопка с таким названием уже есть');
            return;
        }
        const updated = {
            ...data,
            decks: data.decks.map((d) => (d.id === editDeck.id ? { ...d, name: n } : d)),
        };
        if (await save(updated)) setEditDeck(null);
    }

    async function handleDeleteDeck() {
        if (!window.confirm('Удалить стопку? Её слова уйдут в корзину.')) return;
        const now = Date.now();
        const updated = {
            ...data,
            decks: data.decks.filter((d) => d.id !== editDeck.id),
            items: data.items.map((i) =>
                i.deckId === editDeck.id && !i.deleted ? { ...i, deleted: true, deletedAt: now } : i
            ),
        };
        if (await save(updated)) setEditDeck(null);
    }

    return (
        <div className="deck_page">
            <div className="page_top">
                <select
                    className="section_select"
                    value={page}
                    onChange={(e) => navigate('/' + e.target.value)}
                >
                    {SECTIONS.map((s) => (
                        <option key={s.value} value={s.value}>{s.name}</option>
                    ))}
                </select>
                <input
                    className="deck_search"
                    type="text"
                    placeholder="поиск стопки"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button className="plus" onClick={() => navigate('/Add', { state: { page } })}>+</button>
            </div>

            <NavigaTionButton />

            <div className="dl_middle">
                <div className="deck_list">
                    {decks.map((d) => (
                        <button
                            key={d.id}
                            className="deck"
                            onClick={() => handleClick(d)}
                            onContextMenu={(e) => { e.preventDefault(); openEdit(d); }}
                            onTouchStart={() => startPress(d)}
                            onTouchEnd={endPress}
                            onTouchMove={endPress}
                        >
                            <span className="deck_name">{d.name}</span>
                            <span className="deck_count">
                                {data.items.filter((i) => i.deckId === d.id && !i.deleted).length}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="dl_bottom">
                <Back_button />
            </div>

            {editDeck && (
                <div className="modal_bg">
                    <div className="modal">
                        <h2>Стопка</h2>
                        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="название" />
                        <select
                         className="move_select"
                        value={targetPage}
                       onChange={(e) => setTargetPage(e.target.value)}
                           >
                    {SECTIONS.map((s) => (
                      <option key={s.value} value={s.value}>{s.name}</option>
                            ))}
                            </select>
                        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="название" />
                        <button className="study_btn" onClick={handleRename}>Сохранить</button>
                        <button className="study_btn" onClick={handleDeleteDeck}>Удалить стопку</button>
                        <button className="study_btn" onClick={() => setEditDeck(null)}>Закрыть</button>
                        <p>{message}</p>
                    </div>
                </div>
            )}
        </div>
    );
}