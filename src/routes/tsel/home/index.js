/**
 * News Dashboard
 */

import React, { Component } from 'react'
import { Helmet } from "react-helmet";
// rct collapsible card
import RctCollapsibleCard from 'Components/RctCollapsibleCard/RctCollapsibleCard';


export default class HomeWidgets extends Component {
	render() {
		return (
			<div className="news-dashboard-wrapper">
				<Helmet>
					<title>TSEL | Dashboard</title>
					<meta name="description" content="Reactify News Dashboard" />
				</Helmet>
				<div className="row">
					<div className="col-sm-12 col-md-2 col-lg-12">
						<RctCollapsibleCard>
							<h2 style={{textAlign: 'center', display: "grid", height: '600px'}}>Welcome to Poku Partner</h2>
						</RctCollapsibleCard>
					</div>
				</div>
			</div>
		)
	}
}
