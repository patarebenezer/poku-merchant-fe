/**
 * Dasboard Routes
 */
import React from 'react';
import { Redirect, Route, Switch } from 'react-router-dom';

// async components
import {
   // AsyncHomeDashboardComponent,
   // AsyncEarningDashboardComponent,
   // AsyncRewardsDashboardComponent,
   // AsyncCoalitionsDashboardComponent,
   // AsyncAdsDashboardComponent
} from 'Components/AsyncComponent/AsyncComponent';

const Dashboard = ({ match }) => (
   <div className="dashboard-wrapper">
      <Switch>
         <Redirect exact from={`${match.url}/`} to={`${match.url}/home`} />
         {/* <Route path={`${match.url}/home`} component={AsyncHomeDashboardComponent} />
         <Route path={`${match.url}/earning`} component={AsyncEarningDashboardComponent} />
         <Route path={`${match.url}/rewards`} component={AsyncRewardsDashboardComponent} />
         <Route path={`${match.url}/coalitions`} component={AsyncCoalitionsDashboardComponent} />
         <Route path={`${match.url}/ads`} component={AsyncAdsDashboardComponent} /> */}
         
      </Switch>
   </div>
);

export default Dashboard;
