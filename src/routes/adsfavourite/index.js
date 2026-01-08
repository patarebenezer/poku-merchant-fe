/**
 * Pages Routes
 */
import React from 'react';
import { Helmet } from "react-helmet";
import { Redirect, Route, Switch } from 'react-router-dom';

// async components
import {
	AsyncAdsCreateComponent,
	AsyncAdsListComponent,
	AsyncAdsRankComponent,
	AsyncAdsUpdateComponent,
	AsyncAdsFavouriteComponent
} from 'Components/AsyncComponent/AsyncComponent';

const AdsFavourite = ({ match }) => (
	<div className="content-wrapper">
		<Helmet>
			<title>Ads & Favourtie Voucher</title>
			<meta name="description" content="Reactify Widgets" />
		</Helmet>
		{JSON.parse(localStorage.getItem('dataUser')).role == '2' ?
		<Switch>
			<Redirect exact from={`${match.url}/`} to={`${match.url}/user`} />
			<Route path={`${match.url}/create`} component={AsyncAdsCreateComponent} />
			<Route path={`${match.url}/list`} component={AsyncAdsListComponent} />
			<Route path={`${match.url}/rank`} component={AsyncAdsRankComponent} />
			<Route path={`${match.url}/update/:id`} component={AsyncAdsUpdateComponent} />
			<Route path={`${match.url}/favourite`} component={AsyncAdsFavouriteComponent} />
		</Switch>
		: <Redirect to={'/'} /> }
	</div>
);

export default AdsFavourite;
