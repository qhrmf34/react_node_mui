import { MyFunction } from './MyFunction';

export function CustomPage({ count, setCount, dateFrom, dateTo }) {
  return (
    <div>
      <h3>[직접 구현 모드]</h3>
      <MyFunction message="직접 계산한 결과" color="lightyellow" dateFrom={dateFrom} dateTo={dateTo} />
     
      <div className="Click">
        <p>현재 클릭 횟수: {count}</p>
        <button onClick={() => setCount(count + 1)}>숫자 올리기</button>
      </div>

      {count >= 3 && (
        <MyFunction message="3번 클릭 완료" color="orange" dateFrom={dateFrom} dateTo={dateTo} />
      )}
    </div>
  );
}