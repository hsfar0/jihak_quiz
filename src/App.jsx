import React, { useState } from 'react';
import './App.css';

// 오른쪽 표 정답 데이터 (상세 구분)
const CORRECT_ANSWERS = {
  era1: '신생대', p1: '제4기', age1: '2.58',
  p2: '네오기', age2: '23.0',
  p3: '팔레오기', age3: '66.0',

  era2: '중생대', p4: '백악기', age4: '145.0',
  p5: '쥐라기', age5: '201.3',
  p6: '트라이아스기', age6: '252.2',

  era3: '고생대', p7: '페름기', age7: '298.9',
  p8: '석탄기', age8: '358.9',
  p9: '데본기', age9: '419.2',
  p10: '실루리아기', age10: '443.8',
  p11: '오르도비스기', age11: '485.4',
  p12: '캄브리아기', age12: '541.0'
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
              <th colSpan="2">지질 시대</th>
              <th rowSpan="2">절대 연대<br/>(백만 년 전)</th>
            </tr>
            <tr>
              <th className="sub-header">대</th>
              <th className="sub-header">기</th>
            </tr>
          </thead>
          <tbody>
            {/* 신생대 */}
            <tr>
              <td rowSpan="3">{renderCell('era1')}</td>
              <td>{renderCell('p1')}</td>
              <td>{renderCell('age1')}</td>
            </tr>
            <tr>
              <td>{renderCell('p2')}</td>
              <td>{renderCell('age2')}</td>
            </tr>
            <tr>
              <td>{renderCell('p3')}</td>
              <td>{renderCell('age3')}</td>
            </tr>

            {/* 중생대 */}
            <tr>
              <td rowSpan="3">{renderCell('era2')}</td>
              <td>{renderCell('p4')}</td>
              <td>{renderCell('age4')}</td>
            </tr>
            <tr>
              <td>{renderCell('p5')}</td>
              <td>{renderCell('age5')}</td>
            </tr>
            <tr>
              <td>{renderCell('p6')}</td>
              <td>{renderCell('age6')}</td>
            </tr>

            {/* 고생대 */}
            <tr>
              <td rowSpan="6">{renderCell('era3')}</td>
              <td>{renderCell('p7')}</td>
              <td>{renderCell('age7')}</td>
            </tr>
            <tr>
              <td>{renderCell('p8')}</td>
              <td>{renderCell('age8')}</td>
            </tr>
            <tr>
              <td>{renderCell('p9')}</td>
              <td>{renderCell('age9')}</td>
            </tr>
            <tr>
              <td>{renderCell('p10')}</td>
              <td>{renderCell('age10')}</td>
            </tr>
            <tr>
              <td>{renderCell('p11')}</td>
              <td>{renderCell('age11')}</td>
            </tr>
            <tr>
              <td>{renderCell('p12')}</td>
              <td>{renderCell('age12')}</td>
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
    </div>
  );
}

export default App;