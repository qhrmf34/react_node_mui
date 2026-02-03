 import { MyAlert } from './MyLibrary';

export function LibraryPage({ count, setCount, dateFrom, dateTo }) {
  return (
    <div>
      <h3>[외부 라이브러리 모드]</h3>
      <MyAlert message="라이브러리로 계산한 결과" color="lightcyan" dateFrom={dateFrom} dateTo={dateTo} />
     
      <div className="Click">
        <p>현재 클릭 횟수: {count}</p>
        <button onClick={() => setCount(count + 1)}>숫자 올리기</button>
      </div>

      {count >= 3 && (
        <MyAlert message="라이브러리 3번 클릭" color="tomato" dateFrom={dateFrom} dateTo={dateTo} />
      )}
    </div>
  );
}

