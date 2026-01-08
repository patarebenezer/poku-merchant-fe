import React, { Component } from 'react';
import { Doughnut } from 'react-chartjs-2';
import ChartConfig from 'Constants/chart-config';

const data = {
   labels: [
      'Male',
      'Female'
   ],
   datasets: [{
      data: [60, 40],
      backgroundColor: [
         ChartConfig.color.danger,
         ChartConfig.color.primary
      ],
      hoverBackgroundColor: [
         ChartConfig.color.danger,
         ChartConfig.color.primary
      ]
   }]
};

const options = {
   legend: {
      display: false,
      labels: {
         fontColor: ChartConfig.legendFontColor
      }
   },
   cutoutPercentage: 50
};

export default class GenderChart extends Component {

   render() {
      return (
         <Doughnut data={data} options={options} height={200} />
      );
   }
}