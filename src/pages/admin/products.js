import React, {useEffect} from 'react';
import MaterialTable from 'material-table';

import { useDispatch, /* useSelector */} from "react-redux";
import {connect} from "react-redux";
import {bindActionCreators} from "redux";
import {fetcProducts} from "../../redux/actions/admin/productAction";
import * as actionCreators from "../../redux/actions/admin/productAction";
// import { Link } from 'react-router-dom';

function Prodects(props) {
  const columns= [
        { title: 'title', field: 'title' },
        { title:'Slug', field: 'slug', editable:false},
        { title:'User Name', field: 'manager_data.fullname', editable:false},
        { title:'Created At', field: 'address.created_at', type: 'string'},
        // { title:'Url', field: 'url', type: 'string'},
        { 
          title: 'View', 
          field: 'analytics',
          filtering:false,
          editable:false,
          render: rowData => <a href={ '/products/' + rowData.slug}>view</a>,
        },
      ]
      const dispatch = useDispatch();
    useEffect(() => {
        // Update the document title using the browser API
        dispatch(fetcProducts());
    },[dispatch]);
    

  return (
      <div style={{marginTop:'4%'}}> 
    <MaterialTable
      title=""
      columns={columns}
      data={props.oldproducts}
      options={{
        actionsColumnIndex: -1,
        filtering: true
      }}
      
      editable={{
        // onRowAdd: (newData) =>
        //   new Promise((resolve) => {
        //     setTimeout(() => {
        //       resolve();
        //       setState((prevState) => {
        //         const data = [...prevState.data];
        //         data.push(newData);
        //         return { ...prevState, data };
        //       });
        //     }, 600);
        //   }),
        onRowUpdate: (newData, oldData) =>
          new Promise((resolve) => {
            setTimeout(() => {
              resolve();
              if (oldData) {
                props.updateProduct(oldData,newData);
              }
            }, 600);
          }),
        onRowDelete: (oldData) =>
          new Promise((resolve) => {
            setTimeout(() => {
              resolve();
              console.log(oldData);
              props.deleteProduct(oldData);
            }, 600);
          }),
      }}
    />
    </div>
  );
}

function mapStateToProps(state) {
  return {
    oldproducts: state.admin.oldproducts,
  };
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators({
      ...actionCreators,
  }, dispatch);
}

const ProductsTableComponent = connect(
  mapStateToProps,
  mapDispatchToProps
)(Prodects);

export default ProductsTableComponent;