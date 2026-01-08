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
import {dashboardService as service } from '../../services/dashboard';
import Moment from 'moment';

export default class CoalitionPerformanceSummaryStatus extends Component {
	constructor(props) {
		super(props);
		this.state = {
			coalitions: [],
		}
	}

	componentDidMount(){
        this.getCoalitionPerformanceSummary();
	}
	
	getCoalitionPerformanceSummary() {
		service
      	.getCoalitionPerformanceSummary()
      	.then(response => {
			this.setState({coalitions: response.data.data})
		})
	}

	render() {
		return (
			<div className="col-sm-12 col-md-6 w-xs-half-block">
				<RctCollapsibleCard heading="Coalition Merchant Performance Summary" fullBlock>
				<div className="dash-cards">
					<div className="lazy-up">
						<div className="card pt-30 mb-20">
							
								<div className="table-responsive">
									<Table>
										<TableHead>
											<TableRow hover>
												<TableCell>Month</TableCell>
												<TableCell># Customer Redeeming</TableCell>
												<TableCell>Total Points</TableCell>
												<TableCell>Total Vouchers</TableCell>
											</TableRow>
										</TableHead>
										<TableBody>
											<Fragment>
													{this.state.coalitions.map((row, index) => {
															return (
																<TableRow hover key={index}>
																	<TableCell>{row.month_name}</TableCell>
																	<TableCell>{row.cust_redeeming}</TableCell>
																	<TableCell>{row.total_pts}</TableCell>
																	<TableCell>{row.total_voucher}</TableCell>
																</TableRow>
															);
													})}
											</Fragment>
										</TableBody>
									</Table>
							</div>
					</div>
				</div>
			</div>
			</RctCollapsibleCard>
		</div>
		);
	}
}