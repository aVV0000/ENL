import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './Pages/Menu.jsx';
import Sing from './Pages/Sing.jsx';
import Rules from './Pages/Rules.jsx';
import Speak from './Pages/Speak.jsx';
import Words from './Pages/Words.jsx';
import Add from './Pages/Add.jsx';
import Reg from './Pages/Reg.jsx';
import Account from './Pages/Account.jsx';
import Deck from './Pages/Deck.jsx';
import Trash from './Pages/Trash.jsx';
import All from './Pages/All.jsx';
import Settings from './Pages/Settings.jsx';
import BottomBar from './Elements_page/BottomBar.jsx';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Menu />} />
                <Route path="/Sing" element={<Sing />} />
                <Route path="/Reg" element={<Reg />} />
                <Route path="/Account" element={<Account />} />
                <Route path="/Rules" element={<Rules />} />
                <Route path="/Speak" element={<Speak />} />
                <Route path="/Add" element={<Add />} />
                <Route path="/Words" element={<Words />} />
                <Route path="/Deck/:id" element={<Deck />} />
                <Route path="/Trash" element={<Trash />} />
                <Route path="/All" element={<All />} />
                <Route path="/Settings" element={<Settings />} />
            </Routes>
            <BottomBar />
        </BrowserRouter>
    );
}

export default App;