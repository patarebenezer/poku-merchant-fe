/**
 * User Block Component
 */
import React, { Component } from 'react';
import { Dropdown, DropdownToggle, DropdownMenu } from 'reactstrap';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import { Badge } from 'reactstrap';
import { NotificationManager } from 'react-notifications';
import axios from 'axios';
// components
import SupportPage from '../Support/Support';

// redux action
import { logoutUserFromFirebase } from 'Actions';

// intl messages
import IntlMessages from 'Util/IntlMessages';

class UserBlock extends Component {

	state = {
		userDropdownMenu: false,
		isSupportModal: false
	}

	
	// checkAuth(){
	// 	let token = JSON.parse(localStorage.getItem('accessToken'))
	// 	let clientId = JSON.parse(localStorage.getItem('dataUser')).client_id
	// 	const introspectUrl = `${process.env.REACT_APP_API_URL}/partnerpoku/${clientId}`;
	// 	const introspectData =  axios.request({
	// 				method: 'get',
	// 				url: introspectUrl,
	// 				data: {
	// 					"clientId": clientId,
	// 					"grantType":"auth_code"
	// 				},
	// 				headers: {
	// 					'Content-Type': 'application/json',
	// 					'Authorization': `Bearer ${token}`
	// 				}    
	// 		}).then((response => {
	// 			console.log('response', response.data)
	// 			if(response.data.responseCode == 401){
	// 				localStorage.clear();
	// 				location.replace("/signin");
	// 			}
				
	// 		}));
	// }

	/**
	 * Logout User
	 */
	logoutUser(e) {
		e.preventDefault();
		this.props.logoutUserFromFirebase();
	}

	/**
	 * Toggle User Dropdown Menu
	 */
	toggleUserDropdownMenu() {
		this.setState({ userDropdownMenu: !this.state.userDropdownMenu });
	}

	/**
	 * Open Support Modal
	 */
	openSupportModal() {
		this.setState({ isSupportModal: true });
	}

	/**
	 * On Close Support Page
	 */
	onCloseSupportPage() {
		this.setState({ isSupportModal: false });
	}

	/**
	 * On Submit Support Page
	 */
	onSubmitSupport() {
		this.setState({ isSupportModal: false });
		NotificationManager.success('Message has been sent successfully!');
	}

	componentWillMount(){
		// this.checkAuth()
	}

	render() {
		return (
			<div className="top-sidebar">
				<div className="sidebar-user-block">
					<Dropdown
						isOpen={this.state.userDropdownMenu}
						toggle={() => this.toggleUserDropdownMenu()}
						className="rct-dropdown"
					>
						<DropdownToggle
							tag="div"
							className="d-flex align-items-center"
						>
							<div className="user-profile">
								<img
									src={require('Assets/avatars/user-15.jpg')}
									alt="user profile"
									className="img-fluid rounded-circle"
									width="50"
									height="100"
								/>
							</div>
							<div className="user-info" style={{display: 'flex', width: '100%', justifyContent: 'space-between', alignItems: 'center'}}>
								<div className="user-name ml-4" style={{padding : '0px 5px'}}>{JSON.parse(localStorage.getItem('dataUser')).name}</div>
								<i className="zmdi zmdi-chevron-down dropdown-icon"></i>
							</div>
						</DropdownToggle>
						<DropdownMenu>
							<ul className="list-unstyled mb-0">
								<li className="p-15 border-bottom user-profile-top bg-primary rounded-top">
									<p className="text-white mb-0 fs-14">{JSON.parse(localStorage.getItem('dataUser')).name}</p>
									<span className="text-white fs-14">{JSON.parse(localStorage.getItem('dataUser')).email}</span>
								</li>
								
								<li className="border-top">
									<a href="#" onClick={(e) => this.logoutUser(e)}>
										<i className="zmdi zmdi-power text-danger mr-3"></i>
										<span><IntlMessages id="widgets.logOut" /></span>
									</a>
								</li>
							</ul>
						</DropdownMenu>
					</Dropdown>
				</div>
				<SupportPage
					isOpen={this.state.isSupportModal}
					onCloseSupportPage={() => this.onCloseSupportPage()}
					onSubmit={() => this.onSubmitSupport()}
				/>
			</div>
		);
	}
}

// map state to props
const mapStateToProps = ({ settings }) => {
	return settings;
}

export default connect(mapStateToProps, {
	logoutUserFromFirebase
})(UserBlock);
