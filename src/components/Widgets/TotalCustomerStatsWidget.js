/**
 * Today Orders Stats
 */
import React from 'react';
import CountUp from 'react-countup';

// intl messages
import IntlMessages from 'Util/IntlMessages';

// rct card box
import { RctCardContent } from 'Components/RctCard';
const TotalCustomerStats = ({ colorData, TotalCustomer, title}) => (
<div className={colorData} style={{alignContent:"center", margin: "auto"}}>
        <RctCardContent>
        <h4 className="mb-0 text-uppercase">{title}</h4>
        <h1 className="mb-10" style={{fontSize: '45px'}}><CountUp start={0} end={parseInt(TotalCustomer)} /></h1>
        </RctCardContent>
    </div>
);

export default TotalCustomerStats;
