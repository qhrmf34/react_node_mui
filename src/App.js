import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CustomPage } from './practice/CustomPage';
import { LibraryPage } from './practice/LibraryPage';
import { MuiPage } from './practice/MuiPage';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
  },
});

function App() {
  const [count, setCount] = useState(0);
  const [selectedFromDate, setSelectedFromDate] = useState("");
  const [selectedToDate, setSelectedToDate] = useState("");

  return (
    <ThemeProvider theme={theme}>
    <Router>
      <div className="App" style={{ padding: '20px' }}>
        <h1>라이브러리 테스트</h1>

        {/* 이동 버튼 (네비게이션) */}
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/custom"><button>직접 구현 페이지로</button></Link>
          <Link to="/library" style={{ marginLeft: '10px' }}><button>라이브러리 페이지로</button></Link>
          <Link to="/mui" style={{ marginLeft: '10px' }}><button>mui 페이지로</button></Link>
        </nav>

        {/* 공통 입력창 */}
        <div style={{ textAlign: 'right', marginBottom: '20px' }}>
          <label>from 날짜: </label>
          <input
            type="date"
            value={selectedFromDate}
            onChange={(e) => setSelectedFromDate(e.target.value)}
          />
          <label>to 날짜: </label>
          <input
            type="date"
            value={selectedToDate}
            onChange={(e) => setSelectedToDate(e.target.value)}
          />
        </div>
        <hr />

        {/* 3. 경로에 따라 다른 페이지 컴포넌트 렌더링 */}
        <Routes>
          <Route path="/custom" element={
            <CustomPage count={count} setCount={setCount} dateFrom={selectedFromDate} dateTo={selectedToDate} />
          } />
          <Route path="/library" element={
            <LibraryPage count={count} setCount={setCount} dateFrom={selectedFromDate} dateTo={selectedToDate}/>
          } />
          <Route path="/mui" element={
            <MuiPage/>
          } />
          <Route path="/" element={<p>버튼을 눌러 이동하세요!</p>} />
        </Routes>
      </div>
    </Router>
  </ThemeProvider>
  );
}export default App;
