/**
 * Form Elemets
 */
import React, { Component, Fragment } from 'react';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
// page title bar
import PageTitleBar from 'Components/PageTitleBar/PageTitleBar';
import Moment from 'moment';
import MUIDataTable from "mui-datatables";
import { NotificationManager } from 'react-notifications';
// intl messages
import IntlMessages from 'Util/IntlMessages';

import {adsService as service } from '../../../services/ads';
// import ReactDragListView from 'react-drag-listview';
// rct card box
import RctCollapsibleCard from 'Components/RctCollapsibleCard/RctCollapsibleCard';
import { Button } from '@material-ui/core';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';
import Slide from '@material-ui/core/Slide';

const Transition = React.forwardRef(function Transition(props, ref) {
	return <Slide direction="up" ref={ref} {...props} />;
});

export default class RankWidgets extends Component {
	constructor(props) {
		super(props);
		this.state = {
			dataSource: [],
			dataAds: [],
			isEditMode: false,
			ads_mode: false,
			updateRankMessage: '',
			updateRankData: {},
			updateRankPopup: false,
		}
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

	componentDidMount(){
		this.getListData();
	}

	getListData() {
		service
      	.list()
      	.then(response => {
			let dataAds = [];
			response.data.data.forEach((item, i) => {
				if (item.type != 3) {
					dataAds.push({
						ads_id: item.adsId,
						ads_rank: item.adsRank,
						ads_name: item.adsName,
						ads_type: item.type,
						start_date: item.startDate,
						end_date: item.endDate,
						ads_image: item.image,
						ads_status: item.status,
						isEditMode: false
					})
				}
			})
			this.setState({
				dataAds: dataAds,
			});
		})
	}
	
	handleClose = () => {
		this.setState({ updateRankPopup: false });
	};

	render() {
		const that = this;
		const onToggleEditMode = (id, rank, index) => {
			var dataAds = {...this.state.dataAds}
				dataAds[index].isEditMode = true;
			this.setState(dataAds)
		  };

		const onClose = (id, rank, index) => {
			var dataAds = {...this.state.dataAds}
				dataAds[index].isEditMode = false;
			this.setState(dataAds)
		}

		const onSucess = (id, rank, name, index) => {
			let dataAds = {
						ads_id: id,
						ads_rank: rank,
						ads_name: name,
						ads_mode: this.state.ads_mode,
						clientId: JSON.parse(localStorage.getItem('dataUser')).client_id
					}
					console.log('dataAds', dataAds)
			service
			.updateRank(dataAds)
			.then(response => {
				if (response.data.data.status == false) {
					this.setState({isEditMode: false, ads_mode: true, updateRankPopup: true, updateRankMessage: response.data.data.message, updateRankData: response.data.data.data})
				}else{
					this.handleClose()
					NotificationManager.success('Ads rank have been updated');
					this.getListData()
				}
				
			})
		}

		const columns = 
		[
			{
				
				name: "Ads Rank",
				options: {
				  filter: true,
				  customBodyRender: (value) => {
					if(this.state.dataAds[value.index].isEditMode == true){
						if (this.state.dataAds[value.index].ads_id == value.id) {
							return (
								<>
								<input type="number" value={this.state.dataAds[value.index].ads_rank} data-id={value.id} data-rank={value.rank} data-index={value.index} onChange={ (e) => {
									var dataAds = {...this.state.dataAds}
									dataAds[value.index].ads_rank = e.target.value;
									this.setState(dataAds)
								}}/>
								<a href="#" onClick={() => onSucess(value.id, this.state.dataAds[value.index].ads_rank, this.state.dataAds[value.index].ads_name, value.index)}><i className="zmdi zmdi-check-circle text-success zmdi-hc-fw"></i></a>
								<a href="#" onClick={() => onClose(value.id, this.state.dataAds[value.index].ads_rank, value.index)}><i className="zmdi zmdi-close-circle text-danger zmdi-hc-fw"></i></a>
								</>
							)
						}else{
							return (
								<>
								{value.rank}
								<a href="#" onClick={() => onToggleEditMode(value.id,value.rank, value.index)}><i className="zmdi zmdi-edit text-warning zmdi-hc-fw"></i></a>
								</>
							)
						}
					}else{
						if (value.ads_status == "Active") {
							return (
								<>
								{value.rank}
								<a href="#" onClick={() => onToggleEditMode(value.id,value.rank, value.index)}><i className="zmdi zmdi-edit text-warning zmdi-hc-fw"></i></a>
								</>
							)
						} else {
							return (
								<>
								{value.rank}
								</>
							)
						}
					}
					
					
				  }
				}
			},
			{
				name: "Title",
				options: {
				filter: true,
				customBodyRender: (value) => {
					return (
						<a href={`/app/adsfavourite/update/${value.id}`}>{value.name}</a>
					);
				}
				}
		  	},
			{
				name: "Ads Type",
				options: {
				filter: true
				}
			},
		  
		  "Start Date",
		  "End Date",
		  "Ads Status"
		];
		const data = []
		this.state.dataAds.map((n, index) => {
			let type;
			if (n.ads_type == 1) {
				type = 'In App'
			} else if (n.ads_type == 2) {
				type = 'SMS'
			} else if (n.ads_type == 3) {
				type = 'Email'
			} else if (n.ads_type == 4) {
				type = 'Redirect Url'
			}

			let status;
			if (n.ads_status == 0) {
				status = 'Non-active'
			} else if (n.ads_status == 1) {
				status = 'Active'
			} else if (n.ads_status == 2) {
				status = 'Testing'
			}
			
			data[index] = [
						{rank : n.ads_rank, id: n.ads_id, index: index, ads_status:status},
						{name : n.ads_name, id: n.ads_id},
						type,
						Moment(n.start_date).format('YYYY-MM-DD 00:00:00'),
						Moment(n.end_date).format('YYYY-MM-DD 23:59:00'),
						status,
						n.ads_id
			]
		})
		
		const options = {
			filterType: 'dropdown',
			responsive: 'stacked',
			selectableRows: false,
			download: false,
			print: false,
			viewColumns: false,
			rowsPerPage: 30,
			rowsPerPageOptions: [30,60,100],
			customToolbar: () => {
				return (
					<a className="btn btn-primary pull-right" href="/app/adsfavourite/create">Create</a>
				);
			}
		};
			
		return (
			
			<div className="formelements-wrapper">
				<PageTitleBar title={"Ads Rank"} match={this.props.match} />
				<div className="row">
					<div className="col-sm-12 col-md-12 col-xl-12">
					<Dialog
						open={this.state.updateRankPopup}
						TransitionComponent={Transition}
						keepMounted
						onClose={this.handleClose}
						aria-labelledby="alert-dialog-slide-title"
						aria-describedby="alert-dialog-slide-description"
					>
						<DialogTitle id="alert-dialog-slide-title" style={{textAlign: 'center', textTransform: 'capitalize'}}>
							{this.state.updateRankMessage}
						</DialogTitle>
						<DialogContent>
							<DialogContentText id="alert-dialog-slide-description">
								<Table>
									<TableHead>
										<TableRow>
											<TableCell>Ads Title</TableCell>
											<TableCell>Ads Rank</TableCell>
											<TableCell>Status</TableCell>
										</TableRow>
									</TableHead>
									<TableBody>
									<TableRow key={1}>
										<TableCell>{this.state.updateRankData.ads_name_existing}</TableCell>
										<TableCell>{this.state.updateRankData.ads_rank_existing}</TableCell>
										<TableCell>Existing Data</TableCell>
									</TableRow>
									<TableRow key={2}>
										<TableCell>{this.state.updateRankData.ads_name_input}</TableCell>
										<TableCell>{this.state.updateRankData.ads_rank_input}</TableCell>
										<TableCell>New Data</TableCell>
									</TableRow>
									</TableBody>
								</Table>
						</DialogContentText>
						</DialogContent>
						<DialogActions>
							<Button variant="contained" onClick={this.handleClose} className="btn-danger text-white mr-10">Cancel</Button>
							<Button variant="contained" onClick={() => onSucess(this.state.updateRankData.ads_id_input, this.state.updateRankData.ads_rank_input, this.state.updateRankData.ads_name_input, 0)} className="btn-success text-white mr-10">Proceed</Button>
						</DialogActions>
					</Dialog>
						<RctCollapsibleCard>
							<div className="table-responsive">
								{/* <ReactDragListView {...dragProps}> */}
									<MUIDataTable
										data={data}
										columns={columns}
										options={options}
									/>
								{/* </ReactDragListView> */}
							</div>
						</RctCollapsibleCard>
					</div>
					
				</div>
			</div>
		);
	}
}
