import React, { useEffect } from 'react';
import { useDispatch} from "react-redux";
import MaterialTable from 'material-table';
import {connect} from "react-redux";
import {fetchUsers } from '../../redux/actions/admin/usersAction';
import {bindActionCreators} from "redux";
import * as actionCreators from "../../redux/actions/admin/usersAction";

function Users(props) {
    // const {user_data, setUserData} = useState(null);
    // const users = useSelector(state => state.admin.users);
    /* const [table_state, setState1] = React.useState({
        data: props.users
    }); */
    const dispatch = useDispatch();
    useEffect(() => {
        // Update the document title using the browser API
        dispatch(fetchUsers());
    },[dispatch]);
    
    const columns = [
        { title: 'First Name', field: 'first_name'},
        { title: 'Last Name', field: 'last_name'},
        { title:'Email', field: 'email'},
        { title: 'National Code', field: 'national_code', type: 'numeric' },
        { title:'Phone Number', field: 'phone_number', type: 'string'},
        { title:'Status', field: 'is_admin', type: 'string',lookup: { true: 'Admin', false: 'User' },}
    ]
    // const Adduser = (newuser) => {
    //     users.push(newuser);
    //   };
    return (
        <div style={{marginTop:'4%'}}> 
        <MaterialTable
        title=""
        columns={columns}
        data={props.users}
        options={{
            actionsColumnIndex: -1
        }}
        editable={{
            // onRowAdd: (newData) =>
            // new Promise((resolve) => {
            //     setTimeout(() => {
            //     resolve();
            //     // Adduser(newData);
            //     setState1((prevState) => {
            //         const data = [...prevState.data];
            //         data.push(newData);
            //         return { ...prevState, data };
            //     });
            //     }, 600);
            // }),
            // onRowUpdate: (newData, oldData) =>
            // new Promise((resolve) => {
            //     setTimeout(() => {
            //     resolve();
            //     if (oldData) {
            //         setState1((prevState) => {
            //         const data = [...prevState.data];
            //         data[data.indexOf(oldData)] = newData;
            //         return { ...prevState, data };
            //         });
            //     }
            //     }, 600);
            // }),
            onRowDelete: (oldData) =>
            new Promise((resolve) => {
                setTimeout(() => {
                resolve();
                props.deleteUser(oldData);
                // setState1((prevState) => {
                //     const data = [...prevState.data];
                //     data.splice(data.indexOf(oldData), 1);
                //     return { ...prevState, data };
                // });
                }, 600);
            }),
        }}
        />
        </div>
    );
}

function mapStateToProps(state) {
    return {
        users: state.admin.users,
    };
}

function mapDispatchToProps(dispatch) {
    return bindActionCreators({
        ...actionCreators,
    }, dispatch);
}

const UsersTableComponent = connect(
    mapStateToProps,
    mapDispatchToProps
)(Users);

export default UsersTableComponent;
