export function MyFunction({ message, color, dateFrom, dateTo }) {
  const style = {
    padding: '10px',
    backgroundColor: color || 'lightgray',
    borderRadius: '5px',
    margin: '10px 0',
    fontWeight: 'bold',
    textAlign: 'right'
  };

  // 1. 초기 상태일 때 보여줄 텍스트 설정
  let dateLabel = " (날짜 선택 전)";

  // 2. date가 있을 때만 계산 수행
  if (dateFrom&&dateTo) 
    {
    const dayFrom = new Date(dateFrom);
    dayFrom.setHours(0, 0, 0, 0);

    const dayTo = new Date(dateTo);
    dayTo.setHours(0, 0, 0, 0);

    const diffTime = dayTo - dayFrom;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0)
    {
        dateLabel = "에러 : from 날짜가 늦습니다.";
        style.backgroundColor = 'red';
    }
    else if (diffDays === 0) 
    {
      dateLabel = " [결과: A]";
    } 
    else if (diffDays > 0) 
    {
      dateLabel = ` [결과: A+${diffDays}]`;
    } 
    else 
    {
      dateLabel = ` [결과: A${diffDays}]`;
    }

    dateLabel = `${dateLabel} 날짜 차이 : (${diffDays})`;
  }

  return (
    <div style={style}>
       알림: {message}{dateLabel}
    </div>
  );
}
