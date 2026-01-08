/**
 * Today Orders Stats
 */
import React from 'react';
import CountUp from 'react-countup';
import { Badge } from 'reactstrap';

// intl messages
import IntlMessages from 'Util/IntlMessages';

// rct card box
import { RctCardContent } from 'Components/RctCard';
const AvailableVouchersStats = (colorData, total_voucher) => (
    <div className="text-center text-warning" style={{alignContent:"center", margin: "auto"}}>
        <RctCardContent>
        <h4 className="mb-0 text-uppercase">Active Vouchers</h4>
        <h1 className="mb-10">
            <span className="text-warning" style={{fontSize: '45px'}}>
                <Badge color="default" className="py-8 text-warning">&nbsp;</Badge>
                &nbsp; <CountUp start={0} end={total_voucher} /> 
            </span>
            &nbsp; vouchers
        </h1>
        {/* <p className="mb-10" style={{fontSize: '15px'}}>Per 10k</p> */}
        </RctCardContent>
    </div>
);

export default AvailableVouchersStats;
