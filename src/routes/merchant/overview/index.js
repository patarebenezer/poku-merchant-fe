/**
 * Earning Dashboard
 */
import React, { Component, Fragment } from 'react';
import { Helmet } from "react-helmet";
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';

// intl messages
import IntlMessages from 'Util/IntlMessages';

// page title bar
import PageTitleBar from 'Components/PageTitleBar/PageTitleBar';

// rct collapsible card
import RctCollapsibleCard from 'Components/RctCollapsibleCard/RctCollapsibleCard';
import {dashboardService as service } from '../../../services/dashboard';

import Moment from 'moment';

import {
	TotalCustomerStatsWidget,
	AgeDistributionStatsWidget,
	PreferenceDistributionStatsWidget,
	TierDistributionStatsWidget,
	GenderDistributionStatsWidget,
} from "Components/Widgets";

// widgets data
import {
	ageStatus,
	preferenceStatus,
	trafficStatus,
} from './data';

export default class OverviewWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			total_customer: 0,
			fromReportingDate: null,
			toReportingDate: null
		}
	}

	componentDidMount(){
		this.getReportingDate();
		this.getTotalCustomer();
	}

	getReportingDate() {
		service
      	.getReportingDate()
      	.then(response => {
			let dateFrom = response.data.data.min_date ? Moment(response.data.data.min_date).format('YYYY-MM-DD') + ' 00:00:00' : null;
			let dateTo = response.data.data.min_date ? Moment(response.data.data.max_date).format('YYYY-MM-DD') + ' 23:59:59' : null;
			this.setState({fromReportingDate: dateFrom, toReportingDate: dateTo})
		})
	}

	getTotalCustomer() {
		service
      	.getTotalCustomer('')
      	.then(response => {
			  this.setState({total_customer: response.data.data.value})
		})
	}

	
	

	render() {
		const { match } = this.props;
		return (
			<div className="ecom-dashboard-wrapper">
				<Helmet>
					<title>TSEL | Overview Dashboard</title>
					<meta name="description" content="Reactify Ecommerce Dashboard" />
				</Helmet>
				<PageTitleBar title={'Overview Dashboard'} match={match} fromDate={this.state.fromReportingDate} toDate={this.state.toReportingDate} />
				
				<div className="row">
					<div className="col-sm-6 col-md-4 w-xs-half-block">
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20" style={{display: "grid", justifyContent: 'center', alignContent: 'center'}}>
									<p className='text-center text-warning fw-bold text-uppercase' style={{fontSize: "1.2rem"}}>Total Customer</p>
									<TotalCustomerStatsWidget TotalCustomer={this.state.total_customer} colorData="text-center text-warning"/>
								</div>
							</div>
						</div>
						
					</div>
					
					<div className="col-sm-6 col-md-4 w-xs-half-block">
					<RctCollapsibleCard heading="Gender Distribution" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<GenderDistributionStatsWidget />
								</div>
							</div>
						</div>
						</RctCollapsibleCard>
					</div>
					<div className="col-sm-6 col-md-4 w-xs-half-block">
					<RctCollapsibleCard heading="Tier Distribution" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<TierDistributionStatsWidget />
								</div>
							</div>
						</div>
						</RctCollapsibleCard>
					</div>
				</div>
				<div className="row">
					<div className="col-sm-12 col-md-6 w-xs-half-block">
					<RctCollapsibleCard heading="Preference Distribution" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<PreferenceDistributionStatsWidget
										chartData={preferenceStatus}
									/>
								</div>
							</div>
						</div>
						</RctCollapsibleCard>
					</div>
					<div className="col-sm-12 col-md-6 w-xs-half-block">
					<RctCollapsibleCard heading="Age Distribution" fullBlock>
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<AgeDistributionStatsWidget
										chartData={ageStatus}
									/>
								</div>
							</div>
						</div>
						</RctCollapsibleCard>
					</div>
				</div>


			</div>
		)
	}
}
