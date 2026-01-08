/**
 * Form Elemets
 */
import React, { Component } from 'react';
import {
	Button,
	Form,
	FormGroup,
	Label,
	Input,
	FormText,
	Col,
	FormFeedback
} from 'reactstrap';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';

// page title bar
import PageTitleBar from 'Components/PageTitleBar/PageTitleBar';

// intl messages
import IntlMessages from 'Util/IntlMessages';
import { NotificationManager } from 'react-notifications';

import {adsService as service } from '../../../services/ads';

import TagsInput from 'react-tagsinput'

import 'react-tagsinput/react-tagsinput.css'

// rct card box

import RctCollapsibleCard from 'Components/RctCollapsibleCard/RctCollapsibleCard';

export default class CreateWidgets extends Component {
	state = {
		dataSource: [],
		vouchers: [],
		voucher1 : '',
		voucher2 : '',
		voucher3 : '',
		voucher4 : '',
		voucher5 : '',
		voucher6 : '',
		voucher7 : '',
		voucher8 : '',
		voucher9 : '',
		voucher10 : '',
	};

	handleChangeVoucherList = (vouchers) => {
		console.log(vouchers)
		this.setState({vouchers:vouchers})
	  }

	handleUpdateInput = (value) => {
		this.setState({
			dataSource: [
				value,
				value + value,
				value + value + value,
			],
		});
	};

	onSave = (e) => {
		e.preventDefault();
		let formData = {
			vouchers: [
				{favoriteId : 1, voucherId :this.state.voucher1},
				{favoriteId : 2, voucherId :this.state.voucher2},
				{favoriteId : 3, voucherId :this.state.voucher3},
				{favoriteId : 4, voucherId :this.state.voucher4},
				{favoriteId : 5, voucherId :this.state.voucher5},
				{favoriteId : 6, voucherId :this.state.voucher6},
				{favoriteId : 7, voucherId :this.state.voucher7},
				{favoriteId : 8, voucherId :this.state.voucher8},
				{favoriteId : 9, voucherId :this.state.voucher9},
				{favoriteId : 10, voucherId :this.state.voucher10}
			],
			clientId : JSON.parse(localStorage.getItem('dataUser')).client_id
		};
		console.log('formData',formData)
		service
      	.setFavourite(formData)
      	.then(response => {

			console.log('response fav',response)
			  if(response.data.responseCode == '200'){
				NotificationManager.success('Favourite voucher have been updated');
			  }
			
			console.log(response)
	  	}).catch(error => {
			NotificationManager.error('Update Favourite voucher Failed');
		  })
	}

	componentDidMount(){
		service
      	.favourite()
      	.then(response => {
			// console.log(response.data)
			let dataFavourite = [];
			let no;
			response.data.data.forEach((item, i) => {
				no = i+1;
				if(no == '1'){
					this.setState({
						voucher1: item.voucherId,
					});
				}else if(no == '2'){
					this.setState({
						voucher2: item.voucherId,
					});
				}else if(no == '3'){
					this.setState({
						voucher3: item.voucherId,
					});
				}else if(no == '4'){
					this.setState({
						voucher4: item.voucherId,
					});
				}else if(no == '5'){
					this.setState({
						voucher5: item.voucherId,
					});
				}else if(no == '6'){
					this.setState({
						voucher6: item.voucherId,
					});
				}else if(no == '7'){
					this.setState({
						voucher7: item.voucherId,
					});
				}else if(no == '8'){
					this.setState({
						voucher8: item.voucherId,
					});
				}else if(no == '9'){
					this.setState({
						voucher9: item.voucherId,
					});
				}else if(no == '10'){
					this.setState({
						voucher10: item.voucherId,
					});
				}
			})
	  	})
	}
	render() {
		return (
			<div className="formelements-wrapper">
				<PageTitleBar title={"Set Favourite Vouchers"} match={this.props.match} />
				<div className="row">
					<div className="col-sm-12 col-md-12 col-xl-12">
						<RctCollapsibleCard>
						<Form>
						<Table className="table table-lg">
							<TableHead>
								<TableRow>
									<TableCell align="center">Voucher Rank</TableCell>
									<TableCell align="center">Voucher Id</TableCell>
								</TableRow>
							</TableHead>
							<TableBody>
								<TableRow hover key={1}>
									<TableCell align="center">1</TableCell>
									<TableCell align="center">
										<Input type="text" value={this.state.voucher1} onChange={ (e) => this.setState({voucher1: e.target.value })} placeholder="Voucher Id" />
									</TableCell>
								</TableRow>
								<TableRow hover key={2}>
									<TableCell align="center">2</TableCell>
									<TableCell align="center">
										<Input type="text" value={this.state.voucher2} onChange={ (e) => this.setState({voucher2: e.target.value })} placeholder="Voucher Id" />
									</TableCell>
								</TableRow>
								<TableRow hover key={3}>
									<TableCell align="center">3</TableCell>
									<TableCell align="center">
										<Input type="text" value={this.state.voucher3} onChange={ (e) => this.setState({voucher3: e.target.value })} placeholder="Voucher Id" />
									</TableCell>
								</TableRow>
								<TableRow hover key={4}>
									<TableCell align="center">4</TableCell>
									<TableCell align="center">
										<Input type="text" value={this.state.voucher4} onChange={ (e) => this.setState({voucher4: e.target.value })} placeholder="Voucher Id" />
									</TableCell>
								</TableRow>
								<TableRow hover key={5}>
									<TableCell align="center">5</TableCell>
										<TableCell align="center">
											<Input type="text" value={this.state.voucher5} onChange={ (e) => this.setState({voucher5: e.target.value })} placeholder="Voucher Id" />
										</TableCell>
								</TableRow>
								<TableRow hover key={6}>
									<TableCell align="center">6</TableCell>
									<TableCell align="center">
										<Input type="text" value={this.state.voucher6} onChange={ (e) => this.setState({voucher6: e.target.value })} placeholder="Voucher Id" />
									</TableCell>
								</TableRow>
								<TableRow hover key={7}>
									<TableCell align="center">7</TableCell>
									<TableCell align="center">
										<Input type="text" value={this.state.voucher7} onChange={ (e) => this.setState({voucher7: e.target.value })} placeholder="Voucher Id" />
									</TableCell>
								</TableRow>
								<TableRow hover key={8}>
									<TableCell align="center">8</TableCell>
									<TableCell align="center">
										<Input type="text" value={this.state.voucher8} onChange={ (e) => this.setState({voucher8: e.target.value })} placeholder="Voucher Id" />
									</TableCell>
								</TableRow>
								<TableRow hover key={9}>
									<TableCell align="center">9</TableCell>
									<TableCell align="center">
										<Input type="text" value={this.state.voucher9} onChange={ (e) => this.setState({voucher9: e.target.value })} placeholder="Voucher Id" />
									</TableCell>
								</TableRow>
								<TableRow hover key={10}>
									<TableCell align="center">10</TableCell>
									<TableCell align="center">
										<Input type="text" value={this.state.voucher10} onChange={ (e) => this.setState({voucher10: e.target.value })} placeholder="Voucher Id" />
									</TableCell>
								</TableRow>
							</TableBody>
						</Table>
							{/* <FormGroup>
								<Label for="Text">Voucher Id List</Label>
								<TagsInput name="vouchers" maxTags={10} onlyUnique={true} value={this.state.vouchers} onChange={this.handleChangeVoucherList} inputProps={{placeholder: ''}}/>
							</FormGroup> */}
							<Button color="primary" onClick={this.onSave} className="btn btn-block">Submit</Button>
						</Form>
						</RctCollapsibleCard>
						
						
					</div>
					
				</div>
			</div>
		);
	}
}
