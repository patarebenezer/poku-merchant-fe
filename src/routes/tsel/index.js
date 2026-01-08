/**
 * Pages Routes
 */
import React from 'react';
import { Helmet } from "react-helmet";
import { Redirect, Route, Switch } from 'react-router-dom';

// async components
import {
	AsyncTselOverviewComponent,
	AsyncTselRedemptionComponent,
	AsyncTselEarningComponent,
	AsyncTselAdsComponent,
	AsyncTselDownloadComponent,
	AsyncTselVoucherComponent,
	AsyncTselVoucherAssignComponent,
	AsyncTselCustomerComponent,
	AsyncTselRewardsComponent,
	AsyncTselCoalitionsComponent
} from 'Components/AsyncComponent/AsyncComponent';

const Tsel = ({ match }) => (
	<div className="content-wrapper">
		<Helmet>
			<title>TSEL</title>
			<meta name="description" content="Tsel Widgets" />
		</Helmet>
		{JSON.parse(localStorage.getItem('dataUser')).role == '2' ?
		<Switch>
			<Redirect exact from={`${match.url}/`} to={`${match.url}/user`} />
			<Route path={`${match.url}/overview`} component={AsyncTselOverviewComponent} />
			<Route path={`${match.url}/redemption`} component={AsyncTselRedemptionComponent} />
			<Route path={`${match.url}/earning`} component={AsyncTselEarningComponent} />
			<Route path={`${match.url}/ads`} component={AsyncTselAdsComponent} />
			<Route path={`${match.url}/download`} component={AsyncTselDownloadComponent} />
			<Route path={`${match.url}/voucher`} component={AsyncTselVoucherComponent} />
			<Route path={`${match.url}/voucher-assign`} component={AsyncTselVoucherAssignComponent} />
			<Route path={`${match.url}/customer`} component={AsyncTselCustomerComponent} />
			<Route path={`${match.url}/rewards`} component={AsyncTselRewardsComponent} />
			<Route path={`${match.url}/coalitions`} component={AsyncTselCoalitionsComponent} />
		</Switch>
		: <Redirect to={'/'} /> }
	</div>
);

export default Tsel;
