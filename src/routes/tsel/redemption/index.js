/**
 * Earning Dashboard
 */

import React, { Component, Fragment } from 'react';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';

import { Helmet } from "react-helmet";
// intl messages
import IntlMessages from 'Util/IntlMessages';

// page title bar
import PageTitleBar from 'Components/PageTitleBar/PageTitleBar';

// rct collapsible card
import RctCollapsibleCard from 'Components/RctCollapsibleCard/RctCollapsibleCard';

import {
	TotalCustomerStatsWidget,
	VoucherCategoryStatsWidget,
	FavouriteVoucherStatsWidget,
	TierDistributionStatsWidget,
	GenderDistributionStatsWidget
} from "Components/Widgets";

// widgets data
import {
	ageStatus,
	preferenceStatus,
	trafficStatus,
} from './data';


const dataVouchers= [{
	id : "1",
	name : "All Feedback",
	m1: "30",
	m2: "20",
	m3: "10",
	total: "60"
},{
	id : "2",
	name : "Sub-score 1",
	m1: "15",
	m2: "25",
	m3: "35",
	total: "75"
},{
	id : "3",
	name : "Sub-score 2",
	m1: "35",
	m2: "10",
	m3: "15",
	total: "60"
},,{
	id : "4",
	name : "Sub-score 3",
	m1: "35",
	m2: "10",
	m3: "15",
	total: "60"
}]

export default class RedemptionWidgets extends Component {
	render() {
		const { match } = this.props;
		return (
			<div className="ecom-dashboard-wrapper">
				<Helmet>
					<title>TSEL | Redemption Dashboard</title>
					<meta name="description" content="Reactify Ecommerce Dashboard" />
				</Helmet>
				<PageTitleBar title={'Redemption Dashboard'} match={match} />
				
				<div className="row">
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
									<VoucherCategoryStatsWidget
										chartData={trafficStatus}
									/>
								</div>
							</div>
						</div>
					</div>
					<div className="col-sm-12 col-md-6 w-xs-half-block">
						<div className="dash-cards">
							<div className="lazy-up">
								<div className="card pt-30 mb-20">
								<FavouriteVoucherStatsWidget
										chartData={trafficStatus}
									/>
								</div>
							</div>
						</div>
					</div>
				</div>

				<div className="row">
						<div className="col-sm-12 col-md-12 w-xs-half-block">
							<div className="dash-cards">
								<div className="lazy-up">
									<div className="card pt-30 mb-20">
										<RctCollapsibleCard heading="Merchant Voucher Summary" fullBlock>
											<div className="table-responsive">
											<Table>
												<TableHead>
													<TableRow hover>
														<TableCell colSpan="1" align="center">&nbsp;</TableCell>
														<TableCell colSpan="2" align="center">M1</TableCell>
														<TableCell colSpan="2" align="center">M2</TableCell>
														<TableCell colSpan="2" align="center">M3</TableCell>
														<TableCell colSpan="2" align="center">Total</TableCell>
													</TableRow>
													<TableRow>
														<TableCell align="center">&nbsp;</TableCell>
														<TableCell align="center">#Responses</TableCell>
														<TableCell align="center">AVG Score</TableCell>
														<TableCell align="center">#Responses</TableCell>
														<TableCell align="center">AVG Score</TableCell>
														<TableCell align="center">#Responses</TableCell>
														<TableCell align="center">AVG Score</TableCell>
														<TableCell align="center">#Responses</TableCell>
														<TableCell align="center">AVG Score</TableCell>
													</TableRow>
												</TableHead>
												<TableBody>
												<Fragment>
														{dataVouchers.map(n => {
															return (
																<TableRow hover key={n.id}>
																	<TableCell>{n.name}</TableCell>
																	<TableCell align="center">{n.m1}</TableCell>
																	<TableCell align="center">{n.m2}</TableCell>
																	<TableCell align="center">{n.m1}</TableCell>
																	<TableCell align="center">{n.m3}</TableCell>
																	<TableCell align="center">{n.m2}</TableCell>
																	<TableCell align="center">{n.m1}</TableCell>
																	<TableCell align="center">{n.m3}</TableCell>
																	<TableCell align="center">{n.total}</TableCell>
																</TableRow>
															);
														})}
												</Fragment>
												</TableBody>
											</Table>
										</div>
										</RctCollapsibleCard>
								</div>
							</div>
						</div>
					</div>
				</div>

			</div>
		)
	}
}
