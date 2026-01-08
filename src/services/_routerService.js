// routes
import AdsFavourite from 'Routes/adsfavourite';
// import Overview from 'Routes/overview';
import Tsel from 'Routes/tsel';
import Merchant from 'Routes/merchant';
// import Widgets from 'Routes/widgets';

import Dashboard from 'Routes/dashboard';

// async component
import {
} from 'Components/AsyncComponent/AsyncComponent';

export default [
   {
      path: 'dashboard',
      component: Dashboard
   },
   {
      path: 'adsfavourite',
      component: AdsFavourite
   },
   {
      path: 'tsel',
      component: Tsel
   },
   {
      path: 'merchant',
      component: Merchant
   }
]