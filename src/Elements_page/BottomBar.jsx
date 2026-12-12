import { useNavigate } from 'react-router-dom';
import '../Styles/BottomBar.css';

export default function BottomBar() {
    const navigate = useNavigate();

    return (
        <div className="bottom_bar">
            <div className="bar_group">
                <button className="bar_btn" onClick={() => navigate('/All')}>Все данные</button>
                <button className="bar_btn" onClick={() => navigate('/Settings')}>Настройки</button>
            </div>
            <div className="bar_group">
                <button className="bar_btn" onClick={() => navigate('/Trash')}>Корзина</button>
            </div>
        </div>
    );
}