import { differenceInDays, parseISO, startOfDay } from 'date-fns';

export function MyAlert({ message, color, dateFrom, dateTo }) {
  const style = {
    padding: '10px',
    backgroundColor: color || 'lightgray',
    borderRadius: '5px',
    margin: '10px 0',
    fontWeight: 'bold',
    textAlign: 'right'
  };

  let dateResult = " (날짜 선택 전)";

  if (dateFrom&&dateTo) 
    {
    const dateF = startOfDay(parseISO(dateFrom));
    const dateT = startOfDay(parseISO(dateTo));
    const diff = differenceInDays(dateT, dateF);
//날짜를 시작부터 언제까지 설정. from to from이 to보다 최근으로 가면 안된다. 조회할때
//to가 from보다 이전날짜로 되면 안된다. 최소한 같거나 커야한다. 이거는 이거보다 적어야한다. 
//날짜 두개 하나는 from, 하나는 to 기간 설정 
//잘못됐을때 메시지로 알림에 뜨기 
//이전거 선택하면 이거는 왜 안되는지. 
//case 뽑기 
    if (diff < 0)
    {
      dateResult = "에러 : from이 늦습니다.";
      style.backgroundColor = 'red';
    }
    else if(diff === 0) 
    {
      dateResult = "A";
    } 
    else if (diff > 0) 
    {
      dateResult = `A+${diff}`;
    } 
    else 
    {
      dateResult = `A${diff}`;
    }
   
    dateResult = `${dateResult} 날짜 차이 : (${diff})`;
  }

  return (
    <div style={style}>
      알림: {message} | 결과: {dateResult}
    </div>
  );
}