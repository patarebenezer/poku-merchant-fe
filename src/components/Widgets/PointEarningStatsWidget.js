
/**
 * PointEarningStats Stats
 */
import React from 'react';
import CountUp from 'react-countup';
import { Badge } from 'reactstrap';

// intl messages
import IntlMessages from 'Util/IntlMessages';

// rct card box
import { RctCardContent } from 'Components/RctCard';
const PointEarningStats = ({valueIdr, valuePoku}) => (
    <div className="text-center text-warning" style={{alignContent:"center", margin: "auto"}}>
        <RctCardContent>
        <h4 className="mb-0 text-uppercase">Point Earning Rate</h4>
        <h1 className="mb-10">
                <span className="text-warning" style={{fontSize: '45px'}}>
                    <Badge color="default" className="py-8 text-warning">&nbsp;</Badge>
                    &nbsp; <CountUp start={0} end={parseInt(valuePoku)} /> 
                </span>
                &nbsp; PTS
        </h1>
        <p className="mb-10" style={{fontSize: '15px'}}>Per {valueIdr} </p>
        </RctCardContent>
    </div>
);

export default PointEarningStats;

