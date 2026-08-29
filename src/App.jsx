import React, { useState } from 'react';
import './App.css';

// 전체 정답 데이터
const CORRECT_ANSWERS = {
  // 왼쪽 표 정답
  l_eon1: '현생 누대', l_era1: '신생대', l_age1: '66.0',
  l_era2: '중생대', l_age2: '252.2',
  l_era3: '고생대', l_age3: '541.0',
  l_precambrian: '선캄브리아 시대', l_eon2: '원성 누대', l_age4: '2500',
  l_age5: '4000',
  l_eon3: '시성 누대', l_age6: '4600',

  // 오른쪽 표 정답
  r_era1: '신생대', r_p1: '제4기', r_age1: '2.58',
  r_p2: '네오기', r_age2: '23.0',
  r_p3: '팔레오기', r_age3: '66.0',
  r_era2: '중생대', r_p4: '백악기', r_age4: '145.0',
  r_p5: '쥐라기', r_age5: '201.3',
  r_p6: '트라이아스기', r_age6: '252.2',
  r_era3: '고생대', r_p7: '페름기', r_age7: '298.9',
  r_p8: '석탄기', r_age8: '358.9',
  r_p9: '데본기', r_age9: '419.2',
  r_p10: '실루리아기', r_age10: '443.8',
  r_p11: '오르도비스기', r_age11: '485.4',
  r_p12: '캄브리아기', r_age12: '541.0'
};

// 띄어쓰기 차이 무시 함수 (예: '현생 누대' === '현생누대')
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

  // 입력창 렌더링 (제출 후에도 input 구조를 유지하여 레이아웃 변형 방지)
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
      
      <div className="tables-wrapper">
        {/* 왼쪽 표: 요약 구분 */}
        <table>
          <thead>
            <tr>
              <th colSpan="2">지질 시대</th>
              <th rowSpan="2">절대 연대<br/>(백만 년 전)</th>
            </tr>
            <tr>
              <th className="sub-header">누대</th>
              <th className="sub-header">대</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td rowSpan="3">{renderCell('l_eon1')}</td>
              <td>{renderCell('l_era1')}</td>
              <td>{renderCell('l_age1')}</td>
            </tr>
            <tr>
              <td>{renderCell('l_era2')}</td>
              <td>{renderCell('l_age2')}</td>
            </tr>
            <tr>
              <td>{renderCell('l_era3')}</td>
              <td>{renderCell('l_age3')}</td>
            </tr>
            <tr>
              <td rowSpan="3">{renderCell('l_precambrian')}</td>
              <td rowSpan="2">{renderCell('l_eon2')}</td>
              <td>{renderCell('l_age4')}</td>
            </tr>
            <tr>
              <td>{renderCell('l_age5')}</td>
            </tr>
            <tr>
              <td>{renderCell('l_eon3')}</td>
              <td>{renderCell('l_age6')}</td>
            </tr>
          </tbody>
        </table>

        {/* 오른쪽 표: 상세 구분 */}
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
              <td rowSpan="3">{renderCell('r_era1')}</td>
              <td>{renderCell('r_p1')}</td>
              <td>{renderCell('r_age1')}</td>
            </tr>
            <tr>
              <td>{renderCell('r_p2')}</td>
              <td>{renderCell('r_age2')}</td>
            </tr>
            <tr>
              <td>{renderCell('r_p3')}</td>
              <td>{renderCell('r_age3')}</td>
            </tr>
            {/* 중생대 */}
            <tr>
              <td rowSpan="3">{renderCell('r_era2')}</td>
              <td>{renderCell('r_p4')}</td>
              <td>{renderCell('r_age4')}</td>
            </tr>
            <tr>
              <td>{renderCell('r_p5')}</td>
              <td>{renderCell('r_age5')}</td>
            </tr>
            <tr>
              <td>{renderCell('r_p6')}</td>
              <td>{renderCell('r_age6')}</td>
            </tr>
            {/* 고생대 */}
            <tr>
              <td rowSpan="6">{renderCell('r_era3')}</td>
              <td>{renderCell('r_p7')}</td>
              <td>{renderCell('r_age7')}</td>
            </tr>
            <tr>
              <td>{renderCell('r_p8')}</td>
              <td>{renderCell('r_age8')}</td>
            </tr>
            <tr>
              <td>{renderCell('r_p9')}</td>
              <td>{renderCell('r_age9')}</td>
            </tr>
            <tr>
              <td>{renderCell('r_p10')}</td>
              <td>{renderCell('r_age10')}</td>
            </tr>
            <tr>
              <td>{renderCell('r_p11')}</td>
              <td>{renderCell('r_age11')}</td>
            </tr>
            <tr>
              <td>{renderCell('r_p12')}</td>
              <td>{renderCell('r_age12')}</td>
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