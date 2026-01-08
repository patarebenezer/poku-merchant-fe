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
 import { NotificationManager } from 'react-notifications';
 
 import {
  TotalCustomerStatsWidget,
  AgeDistributionStatsWidget,
  PreferenceDistributionStatsWidget,
  TierDistributionStatsWidget,
  GenderDistributionStatsWidget,
  PokuDailyPerformanceStatsWidget,
  AverageBehaviorStatsWidget,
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
    performances: [],
    feedbacks: [],
    feedbackparts: [],
    filters: [],
    fromReportingDate: null,
    toReportingDate: null
   }
  }
 
  componentDidMount(){
   this.getReportingDate();
   this.getTotalCustomer();
   this.getPokuPerformanceSummary();
   this.getFeedback();
   this.getFilterForDownload();
  }
 
  handleUpdate = (e) => {
   console.log("handleUpdate", e.target.value)
   e.preventDefault();
   this.setState({filter:e.target.value})
  }
  
  getFilterForDownload() {
   service
        .getFilterForDownload('ratinghistory')
        .then(response => {
    //   alert('filter download')
      console.log('getFilterForDownload', response.data.data);
      this.setState({filters: response.data.data})
   })
  }
 
  downloadCustInfo = () => {
   this.getDownloadCustomerInformation();
  }
 
  
  downloadRatingHistory= () => {
   this.getDownloadRatingHistory();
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
      // this.setState({total_customer: response.data.data.value})
      this.setState({total_customer: 200})
   })
  }
 
  getDownloadCustomerInformation() {
   service
        .getDownloadCustomerInformation('')
        .then(response => {
      console.log('getDownloadCustomerInformation', response.data.data);
    this.getDownloadFile(response.data.data, 'CustomerInformation')
   })
  }
 
  getDownloadRatingHistory() {
   service
        .getDownloadRatingHistory(this.state.filter)
        .then(response => {
      console.log('getDownloadRatingHistory', response.data.data);
    this.getDownloadFile(response.data.data, 'RatingHistory')
   })
  }
 
 
  getPokuPerformanceSummary() {
   service
        .getPokuPerformanceSummary('')
        .then(response => {
      console.log('getPokuPerformanceSummary', response.data.data)
      this.setState({performances: response.data.data})
   })
  }
 
  getFeedback() {
   service
        .getFeedback('')
        .then(response => {
      console.log('getFeedback', response.data.data)
      this.setState({feedbacks: response.data.data, feedbackparts: response.data.data[0].detail})
   })
  }
 
  getDownloadFile = (items, type) => {
   console.log('itemnya', items)
   if (Object.keys(items)) {
    let row = [];
    if (Object.keys(items).length > 0) {
     items.forEach((element) => {
      row.push(element);
     });
     
     const replacer = (key, value) => value === null ? '' : value; 
     const header = Object.keys(row[0]);
     let csv = row.map(row => header.map(fieldName => JSON.stringify(row[fieldName], replacer)).join(','));
     csv.unshift(header.join(','));
     csv = csv.join('\r\n');
     var downloadLink = document.createElement("a");
     var blob = new Blob(["\ufeff", csv]);
     var url = URL.createObjectURL(blob);
     downloadLink.href = url;
     downloadLink.download = "poku-download-"+type+"-"+(Moment().format('YYYY-MM-DD'))+".csv";
     document.body.appendChild(downloadLink);
     downloadLink.click();
     document.body.removeChild(downloadLink);
    }else{
     NotificationManager.warning("Empty data");
    }
 
   }else{
    NotificationManager.warning("Empty data");
   }
   
  }
  
  
 
  render() {
   const { match } = this.props;
   var items = []
   {this.state.feedbacks.map((item, index) => {
    items.push(item.detail)
   })}
   return (
    <div className="ecom-dashboard-wrapper">
     <Helmet>
      <title>TSEL | Overview Dashboard</title>
      <meta name="description" content="Reactify Ecommerce Dashboard" />
     </Helmet>
     <PageTitleBar title={'Overview Dashboard'} match={match} fromDate={this.state.fromReportingDate} toDate={this.state.toReportingDate} />
     
     <div className="row">
      <div className="col-sm-6 col-md-4 w-xs-half-block">
       <div className=""  style={{display: "grid", background: "#c41a22"}}>
        <TotalCustomerStatsWidget TotalCustomer={this.state.total_customer} colorData="text-center text-white"/>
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
 
     <div className="row">
       <AverageBehaviorStatsWidget/>
       <div className="col-sm-12 col-md-6 w-xs-half-block">
       <RctCollapsibleCard heading="POKU Perfomance Summary" fullBlock>
        <div className="dash-cards">
         <div className="lazy-up">
          <div className="card pt-30 mb-20">
           
           
           <div className="table-responsive">
            <Table>
             <TableHead>
              <TableRow hover>
               <TableCell>Month</TableCell>
               <TableCell align="right">Point Earning</TableCell>
               <TableCell align="right">Point Burning</TableCell>
               <TableCell align="right">Point Coalition</TableCell>
              </TableRow>
             </TableHead>
             <TableBody>
              <Fragment>
              {this.state.performances.map((n, index) => {
               return (
                <TableRow hover key={index}>
                 <TableCell>{n.month_name}</TableCell>
                 <TableCell align="right">{n.pts_issued}</TableCell>
                 <TableCell align="right">{n.sum_pts_burning}</TableCell>
                 <TableCell align="right">{n.sum_pts_coalition}</TableCell>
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
     </div>
 
     <div className="row">
      <div className="col-sm-12 col-md-12 w-xs-half-block">
       <RctCollapsibleCard heading="Feedback Summary" fullBlock>
        <div className="dash-cards">
         <div className="lazy-up">
          <div className="card pt-30 mb-20">
           
            <div className="table-responsive">
            <Table>
             <TableHead>
              <TableRow hover>
               <TableCell colSpan="1" align="center">&nbsp;</TableCell>
               {this.state.feedbacks.map((item, index) => {
                return (
                <TableCell colSpan="2" align="center">{item.month_name}</TableCell>
                )
               })}
              </TableRow>
              <TableRow>
               <TableCell align="center">&nbsp;</TableCell>
               {this.state.feedbacks.map((item, index) => {
               return (
                <>
                <TableCell align="center">#Responses</TableCell>
                <TableCell align="center">AVG Score</TableCell>
                </>
                )
               })}
              </TableRow>
             </TableHead>
             <TableBody>
              {this.state.feedbackparts.map((item, index) => {
               return (
                 <TableRow hover key={index}>
                  <TableCell>{item.feedback_question}</TableCell>
                  {items.map((value, i) => {
                   return ( 
                   <>
                    <TableCell align="center">{value[index].count_responses}</TableCell>
                    <TableCell align="center">{value[index].avg_feedback}</TableCell>
                   </>
                   )
                  })}
                 </TableRow>
                 )
               })}
             </TableBody>
            </Table>
           </div>
           
         </div>
        </div>
       </div>
       </RctCollapsibleCard>
      </div>
     </div>
 
     <PokuDailyPerformanceStatsWidget chartData="all"/>
 
     <div className="row">
      <div className="col-sm-12 col-md-6 w-xs-half-block">
       <div className="col-sm-12 col-md-12 w-xs-half-block">
        <RctCollapsibleCard heading="Download Customer Information" headingCustomClasses={'padding-bottom-25'} fullBlock>
         <div className="sub-lvl-heading">
          <i>Automatically download all of merchant’s customer information</i>
         </div>
         <div className="dash-cards">
          <div className="lazy-up">
           <div className="card pt-30 mb-20">
            <div className="row">
             <div className="col-sm-12 col-md-12 col-xl-12">
              <button onClick={this.downloadCustInfo}>Download CSV</button>
             </div>
            </div>
           </div>
          </div>
         </div>
        </RctCollapsibleCard>
       </div>
      </div>
      <div className="col-sm-12 col-md-6 w-xs-half-block">
       <div className="col-sm-12 col-md-12 w-xs-half-block">
        <RctCollapsibleCard heading="Download Rating History" headingCustomClasses={'padding-bottom-25'} fullBlock>
         <div className="sub-lvl-heading">
          <i>Choose time filter to download</i>
         </div>
         <div className="dash-cards">
          <div className="lazy-up">
           <div className="card pt-30 mb-20">
            <div className="row">
             <div className="col-sm-12 col-md-12 col-xl-4">
              <select onChange={(e) => this.handleUpdate(e)} value={this.state.value}>
               <option value="">Time Filter</option>
               {this.state.filters.map((row,index)=> {
                return (
                 <option key={index} value={row.month_no}>{row.month_name}</option>
                );
               })}
              </select>
             </div>
             <div className="col-sm-12 col-md-12 col-xl-8">
              <button onClick={this.downloadRatingHistory}>Download CSV</button>
             </div>
            </div>
           </div>
          </div>
         </div>
        </RctCollapsibleCard>
       </div>
      </div>
     </div>
 
    </div>
   )
  }
 }
 