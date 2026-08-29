import React, { useState } from 'react';
import './App.css';

// 정답 데이터
const CORRECT_ANSWERS = {
  era1: '신생대', age1: '66.0',
  era2: '중생대', age2: '252.2',
  era3: '고생대', age3: '541.0',
  eon1: '원성 누대', age4: '2500',
  eon2: '시성 누대', age5: '4000', age6: '4600'
};

function App() {
  const [inputs, setInputs] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 입력값 변경 핸들러
  const handleInputChange = (e, id) => {
    setInputs({
      ...inputs,
      [id]: e.target.value
    });
  };

  // 제출 버튼 핸들러
  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  // 빈칸 렌더링 함수 (제출 전: 입력창 / 제출 후: 정답 및 색상 표시)
  const renderCell = (id) => {
    if (!isSubmitted) {
      return (
        <input 
          type="text" 
          value={inputs[id] || ''} 
          onChange={(e) => handleInputChange(e, id)} 
        />
      );
    } else {
      const isCorrect = inputs[id]?.trim() === CORRECT_ANSWERS[id];
      return (
        <span className={isCorrect ? 'correct' : 'incorrect'}>
          {CORRECT_ANSWERS[id]}
        </span>
      );
    }
  };

  return (
    <div className="quiz-container">
      <h2>지구과학 지질시대 퀴즈</h2>
      <table>
        <thead>
          <tr>
            <th colSpan="3">지질 시대</th>
            <th>절대 연대<br/>(백만 년 전)</th>
          </tr>
          <tr>
            <th colSpan="2">누대</th>
            <th>대</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td rowSpan="6">선캄브리아 시대</td>
            <td rowSpan="3">현생<br/>누대</td>
            <td>{renderCell('era1')}</td>
            <td style={{borderBottom: 'none'}}>{renderCell('age1')}</td>
          </tr>
          <tr>
            <td>{renderCell('era2')}</td>
            <td style={{borderTop: 'none', borderBottom: 'none'}}>{renderCell('age2')}</td>
          </tr>
          <tr>
            <td>{renderCell('era3')}</td>
            <td style={{borderTop: 'none', borderBottom: 'none'}}>{renderCell('age3')}</td>
          </tr>
          <tr>
            <td rowSpan="2">{renderCell('eon1')}</td>
            <td rowSpan="2"></td>
            <td style={{borderTop: 'none', borderBottom: 'none'}}>{renderCell('age4')}</td>
          </tr>
          <tr>
            <td style={{borderTop: 'none', borderBottom: 'none'}}>{renderCell('age5')}</td>
          </tr>
          <tr>
            <td>{renderCell('eon2')}</td>
            <td></td>
            <td style={{borderTop: 'none'}}>{renderCell('age6')}</td>
          </tr>
        </tbody>
      </table>
      
      {!isSubmitted ? (
        <button onClick={handleSubmit}>제출</button>
      ) : (
        <button onClick={() => { setIsSubmitted(false); setInputs({}); }}>다시 풀기</button>
      )}
    </div>
  );
}

export default App;