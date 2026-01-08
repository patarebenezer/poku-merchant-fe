/**
 * Pages Routes
 */
import React from 'react';
import { Helmet } from "react-helmet";
import { Redirect, Route, Switch } from 'react-router-dom';

// async components
import {
	AsyncMerchantHomeComponent,
	AsyncMerchantOverviewComponent,
	AsyncMerchantAdsComponent,
	AsyncMerchantCoalitionsComponent,
	AsyncMerchantEarningComponent,
	AsyncMerchantRewardsComponent,
	AsyncMerchantDownloadComponent
} from 'Components/AsyncComponent/AsyncComponent';

const Merchant = ({ match }) => (
	<div className="content-wrapper">
		<Helmet>
			<title>Merchant</title>
			<meta name="description" content="Overview" />
		</Helmet>
		{JSON.parse(localStorage.getItem('dataUser')).role == '1' ?
		<Switch>
			<Redirect exact from={`${match.url}/`} to={`${match.url}/user`} />
			<Route path={`${match.url}/home`} component={AsyncMerchantHomeComponent} />
			<Route path={`${match.url}/overview`} component={AsyncMerchantOverviewComponent} />
			<Route path={`${match.url}/download`} component={AsyncMerchantDownloadComponent} />
			<Route path={`${match.url}/ads`} component={AsyncMerchantAdsComponent} />
			<Route path={`${match.url}/coalitions`} component={AsyncMerchantCoalitionsComponent} />
			<Route path={`${match.url}/earning`} component={AsyncMerchantEarningComponent} />
			<Route path={`${match.url}/rewards`} component={AsyncMerchantRewardsComponent} />
		</Switch>
		: <Redirect to={'/'} /> }
	</div>
);

export default Merchant;
