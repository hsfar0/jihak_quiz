import React, { useState } from 'react';
import './App.css';

// 오른쪽 표 정답 데이터 (상세 구분)
const CORRECT_ANSWERS = {
  eon1: '현생누대', eon2: '원생누대', eon3: '시생누대',

  era1: '신생대', era2: '중생대', era3: '고생대',

  p1: '제4기', p2: '네오기', p3: '팔레오기',
  p4: '백악기', p5: '쥐라기', p6: '트라이아스기',
  p7: '페름기', p8: '석탄기', p9: '데본기', p10: '실루리아기', p11: '오르도비스기', p12: '캄브리아기'
};

// 띄어쓰기 차이 무시 함수
const normalize = (val) => (val || '').toString().trim().replace(/\s+/g, '');

function App() {
  const [inputs, setInputs] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e, id) => {
    setInputs({
      ...inputs,
      [id]: e.target.value
    });
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setInputs({});
  };

  const renderCell = (id) => {
    const userValue = inputs[id] || '';
    const correctAnswer = CORRECT_ANSWERS[id];

    if (!isSubmitted) {
      return (
        <input
          type="text"
          className="cell-input"
          value={userValue}
          onChange={(e) => handleInputChange(e, id)}
        />
      );
    } else {
      const isCorrect = normalize(userValue) === normalize(correctAnswer);
      return (
        <input
          type="text"
          className={`cell-input ${isCorrect ? 'correct' : 'incorrect'}`}
          value={isCorrect ? userValue : correctAnswer}
          readOnly
        />
      );
    }
  };

  return (
    <div className="quiz-container">
      <h2>지구과학 지질시대 암기 퀴즈</h2>
      
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th colSpan="3">지질 시대</th>
            </tr>
            <tr>
              <th className="sub-header">누대</th>
              <th className="sub-header">대</th>
              <th className="sub-header">기</th>
            </tr>
          </thead>
          <tbody>
            {/* 현생누대 */}
            <tr>
              <td rowSpan="12">{renderCell('eon1')}</td>
              <td rowSpan="3">{renderCell('era1')}</td> {/* 신생대 */}
              <td>{renderCell('p1')}</td>
            </tr>
            <tr><td>{renderCell('p2')}</td></tr>
            <tr><td>{renderCell('p3')}</td></tr>
            <tr>
              <td rowSpan="3">{renderCell('era2')}</td> {/* 중생대 */}
              <td>{renderCell('p4')}</td>
            </tr>
            <tr><td>{renderCell('p5')}</td></tr>
            <tr><td>{renderCell('p6')}</td></tr>
            <tr>
              <td rowSpan="6">{renderCell('era3')}</td> {/* 신생대 */}
              <td>{renderCell('p7')}</td>
            </tr>
            <tr><td>{renderCell('p8')}</td></tr>
            <tr><td>{renderCell('p9')}</td></tr>
            <tr><td>{renderCell('p10')}</td></tr>
            <tr><td>{renderCell('p11')}</td></tr>
            <tr><td>{renderCell('p12')}</td></tr>

            {/* 원생누대 */}
            <tr>
              <td rowSpan="1">{renderCell('eon2')}</td>
              <td></td>
              <td></td>
            </tr>

            {/* 시생누대 */}
            <tr>
              <td rowSpan="1">{renderCell('eon3')}</td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="button-group">
        {!isSubmitted ? (
          <button onClick={handleSubmit}>제출</button>
        ) : (
          <button className="reset-btn" onClick={handleReset}>다시 풀기</button>
        )}
      </div>

      <p>&#8251;뭔가 좀 밋밋한데 좋은 아이디어 있으면 말 좀 해주시길 바랍니다.</p>
    </div>
  );
}

export default App;