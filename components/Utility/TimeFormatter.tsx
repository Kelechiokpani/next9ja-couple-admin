import React from 'react';
import moment from 'moment-timezone';



const TimeDisplay = ({ createdAt}:any) => {

      const userTimeZone = moment.tz.guess();
      const createdAtLocal = moment(createdAt).tz(userTimeZone).format('YYYY-MM-DD HH:mm:ss');

      return (
            <div className="flex">
                <div className="text-sm">{createdAtLocal}</div>
            </div>

      );
};

export default TimeDisplay;