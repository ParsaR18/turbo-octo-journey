import DateObject from 'react-date-object';
import persian from 'react-date-object/calendars/persian';

export const getTodayDate = () => {
  return new DateObject({ calendar: persian }).format('YYYY/MM/DD');
};