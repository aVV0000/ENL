import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Styles/NavButton.css';

export default function NavigaTionButton() {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    function go(path) {
        setOpen(false);
        navigate(path);
    }

    function study() {
        go('/' + (localStorage.getItem('lastStudy') || 'Words'));
    }

    return (
        <div className="Page_Navigation">
            <button className="Nav_Page" onClick={() => setOpen(true)}>☰</button>

            <div className={open ? 'overlay show' : 'overlay'} onClick={() => setOpen(false)} />

            <nav className={open ? 'side_panel open' : 'side_panel'}>
                <button className="close_panel" onClick={() => setOpen(false)}>✕</button>
                <button className="side_link" onClick={study}>Изучать материал</button>
                <button className="side_link" onClick={() => go('/All')}>Все данные</button>
                <button className="side_link" onClick={() => go('/Trash')}>Корзина</button>
                <button className="side_link" onClick={() => go('/Settings')}>Настройки</button>
            </nav>
        </div>
    );
}