import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Paper from '@material-ui/core/Paper';
import Grid from '@material-ui/core/Grid';
import Divider from '@material-ui/core/Divider';
import TextField from '@material-ui/core/TextField';
import Typography from '@material-ui/core/Typography';
import List from '@material-ui/core/List';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Avatar from '@material-ui/core/Avatar';
import Fab from '@material-ui/core/Fab';
import SendIcon from '@material-ui/icons/Send';
import AddIcon from '@material-ui/icons/Add';
import Dialog from '@material-ui/core/Dialog';
import DialogTitle from '@material-ui/core/DialogTitle';
import DialogContent from '@material-ui/core/DialogContent';
import Button from "@material-ui/core/Button";
import ListItemAvatar from '@material-ui/core/ListItemAvatar';
import { useDispatch, useSelector } from "react-redux";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { fetchChats, SaveChat, ReadMessages } from "../../redux/actions/chatActions";
import * as actionCreators from "../../redux/actions/chatActions";

const useStyles = makeStyles({
    table: {
        minWidth: 650,
    },
    chatSection: {
        width: '100%',
        height: '83vh'
    },
    headBG: {
        backgroundColor: '#e0e0e0'
    },
    borderRight500: {
        borderRight: '1px solid #e0e0e0'
    },
    messageArea: {
        height: '70vh',
        overflowY: 'auto',
    }
});



// window.location.reload();

const Chat = (props) => {
    const [open, setOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const mockusers = [
        { id: 1, name: 'Alice Johnson', photo: 'https://i.pravatar.cc/150?img=1' },
        { id: 2, name: 'Bob Smith', photo: 'https://i.pravatar.cc/150?img=2' },
        { id: 3, name: 'Charlie Brown', photo: 'https://i.pravatar.cc/150?img=3' },
        { id: 4, name: 'Diana Prince', photo: 'https://i.pravatar.cc/150?img=4' },
        { id: 5, name: 'Ethan Hunt', photo: 'https://i.pravatar.cc/150?img=5' },
        { id: 6, name: 'Fiona Gallagher', photo: 'https://i.pravatar.cc/150?img=6' },
        { id: 7, name: 'George Clooney', photo: 'https://i.pravatar.cc/150?img=7' },
        { id: 8, name: 'Hannah Montana', photo: 'https://i.pravatar.cc/150?img=8' },
        { id: 9, name: 'Ian Malcolm', photo: 'https://i.pravatar.cc/150?img=9' },
        { id: 10, name: 'Julia Roberts', photo: 'https://i.pravatar.cc/150?img=10' },
        { id: 11, name: 'Kevin Hart', photo: 'https://i.pravatar.cc/150?img=11' },
        { id: 12, name: 'Laura Croft', photo: 'https://i.pravatar.cc/150?img=12' },
        { id: 13, name: 'Mike Wazowski', photo: 'https://i.pravatar.cc/150?img=13' },
        { id: 14, name: 'Nina Simone', photo: 'https://i.pravatar.cc/150?img=14' },
        { id: 15, name: 'Oscar Wilde', photo: 'https://i.pravatar.cc/150?img=15' },
        { id: 16, name: 'Penny Lane', photo: 'https://i.pravatar.cc/150?img=16' },
        { id: 17, name: 'Quincy Jones', photo: 'https://i.pravatar.cc/150?img=17' },
        { id: 18, name: 'Rita Hayworth', photo: 'https://i.pravatar.cc/150?img=18' },
        { id: 19, name: 'Sam Winchester', photo: 'https://i.pravatar.cc/150?img=19' },
        { id: 20, name: 'Tina Fey', photo: 'https://i.pravatar.cc/150?img=20' },
      ];
      
      const filteredUsers = mockusers.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    const [selectedUsers, setSelectedUsers] = useState([]);

    var elem = document.querySelector("#root > div > div.px-6.min-h-screen > div > div.MuiPaper-root.MuiGrid-root.makeStyles-chatSection-15.MuiGrid-container.MuiPaper-elevation1.MuiPaper-rounded > div.MuiGrid-root.makeStyles-borderRight500-17.MuiGrid-item.MuiGrid-grid-xs-2 > ul:nth-child(4) > div:nth-child(1)");
    useEffect(() => {
        const checkExist = setInterval(() => {
            if (elem !== null) {
                console.log("Exists!");
                clearInterval(checkExist);
                elem.click();
            }
            else {
                elem = document.querySelector("#root > div > div.px-6.min-h-screen > div > div.MuiPaper-root.MuiGrid-root.makeStyles-chatSection-15.MuiGrid-container.MuiPaper-elevation1.MuiPaper-rounded > div.MuiGrid-root.makeStyles-borderRight500-17.MuiGrid-item.MuiGrid-grid-xs-2 > ul:nth-child(4) > div:nth-child(1)");
            }
        }, 100);
    }, []);
    var div = document.getElementById('messageArea');
    if (div !== null)
        div.scrollTop = div.scrollHeight - div.clientHeight;
    const [message_list, setmessage] = useState([]);
    const [userName, setuserName] = useState("");
    const [photo, setPhoto] = useState("");
    const [message_title, setmessage_title] = useState("");
    const [product_slug, setproduct_slug] = useState("");
    const [product_id, setproduct_id] = useState(0);
    const [cur_message, setcur_message] = useState("");
    const [cur_user_id, setcur_user_id] = useState(0);
    const [cur_user, setcur_user] = useState(null);
    const [flag, setflag] = useState(false);
    const classes = useStyles();
    var me = useSelector(state => state.auth.user);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchChats());
    }, []);

    useEffect(() => {
        if (cur_user != null) {
            selectedUser(cur_user);
        }
    }, [props]);

    const selectedUser = (user) => {
        if (props.chat_list.length === 0) return;
        var messages = props.chat_list.message_list;
        var cur_messages = [];
        for (var i = 0; i < messages.length; i++) {
            if (messages[i].user_id === user.user_id && messages[i].product_id === user.product_id) {
                messages.is_new = false;
                cur_messages.push(messages[i]);
            }
        }
        setcur_user(user);
        setmessage_title(user.product_title);
        setproduct_slug(user.product_slug);
        setuserName(user.user_name);
        setPhoto(user.photo);
        setmessage(cur_messages);
        setproduct_id(user.product_id);
        setcur_user_id(user.user_id);
        // dispatch(ReadMessages({'sender_id': user.user_id, 'receiver_id': me.id})); 
        setflag(false);
        var photo = user.photo;
        // const interval = setInterval(() => {
        //     dispatch(ReadMessages({'sender_id': user.user_id, 'receiver_id': me.id}));
        //   }, 10000);
    };
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && cur_message.length > 0 && cur_user_id !== 0) {
            var new_messange = {
                'product_id': product_id,
                'created_at': new Date().toLocaleString(),
                'chat_detail': cur_message,
                'sender_id': me.id,
                'receiver_id': cur_user_id,
                'is_new': true
            };
            setcur_message("");
            setflag(true);
            dispatch(SaveChat(new_messange));
        }
    }
    const sendMessage = () => {
        if (cur_message.length > 0 && cur_user_id !== 0) {
            var new_messange = {
                'product_id': product_id,
                'created_at': new Date().toLocaleString(),
                'chat_detail': cur_message,
                'sender_id': me.id,
                'receiver_id': cur_user_id,
                'is_new': true
            };
            setcur_message("");
            setflag(true);
            dispatch(SaveChat(new_messange));
        }
    }
    const changeTime = (time_stamp) => {
        var str = time_stamp.replace(/T|\:\d\dZ/g, ' ')
        str = str.split('.')[0]
        return str;
    }

    const addUser = () => {
        setOpen(true);
    }
    const handleClose = () => {
        setOpen(false);
      };
     // Add user to selected users
     const handleUserSelect = (user) => {
        if (!selectedUsers.some(selectedUser => selectedUser.id === user.id)) {
          setSelectedUsers([...selectedUsers, user]);
          setSearchTerm(''); // Clear search term after selection
        }
      };

      const handleUserRemove = (user) => {
        setSelectedUsers(selectedUsers.filter((selectedUser) => selectedUser.id !== user.id));
      };

    // Handle OK button click
    const handleOkClick = () => {
        // You can handle the selected users as needed
        console.log("Selected Users:", selectedUsers);
        handleClose();
    };

    const handleInputChange = (e) => {
        setSearchTerm(searchTerm + e.key);
    };

    // Handle removal of a user from the selected users
    const handleKeyPress = (e) => {
        /*if (e.key === 'Backspace' && searchTerm.trim() === '') {
          // Remove last selected user on backspace if input is empty
          setSelectedUsers(selectedUsers.slice(0, -1));
        }*/
    };

    return (
        <div style={{ marginTop: '1.5%' }}>
            <Grid container>
                <Grid item xs={12}>
                    <Typography variant="h5" className="header-message">Chat</Typography>
                </Grid>
            </Grid>
            <Grid container component={Paper} style={{ height: "100%", marginBottom: "2rem" }} className={classes.chatSection}>
                <Grid item md={2} xs={12} className={classes.borderRight500} style={{overflowY:"auto"}}>
                    <List>

                        {userName && (
                            <ListItem button key="RemySharp">

                                <ListItemAvatar>
                                    <Avatar className={classes.avatar}>
                                        <Avatar alt="Cindy Baker"
                                            src={photo} />
                                    </Avatar>
                                </ListItemAvatar>
                                <div>
                                    <div style={{ textAlign: "center", fontWeight: "bold" }} primary={product_slug}>{product_slug}</div>
                                    <div style={{ textAlign: "center", fontWeight: "bold" }} primary={userName}>{userName}</div>
                                </div>
                            </ListItem>
                        )}

                    </List>
                    <Divider />
                    <Divider />

                    <List>
                        {props.chat_list.user_list && props.chat_list.user_list.map(user => (
                            <ListItem button key={user.user_id} onClick={() => { selectedUser(user); dispatch(ReadMessages({ 'sender_id': user.user_id, 'receiver_id': me.id })); }}>
                                <ListItemAvatar>
                                    <Avatar className={classes.avatar}>
                                        <Avatar alt="Cindy Baker"
                                            src={user.photo} />
                                    </Avatar>
                                </ListItemAvatar>
                                <div>
                                    <ListItemText style={{ textAlign: "center" }} primary={user.product_slug}></ListItemText>
                                    <ListItemText style={{ textAlign: "center" }} primary={user.user_name}></ListItemText>
                                </div>

                                {user.new_message > 0 && <ListItemText secondary={
                                    <span style={{
                                        height: '25px',
                                        width: '25px',
                                        borderRadius: '50%',
                                        backgroundColor: "#F6E05F",
                                        fontSize: 20,
                                        display: 'inline-block',
                                        paddingRight: '5%',
                                        textAlign: "center",
                                        color: 'black'
                                    }}>
                                        {user.new_message}
                                    </span>
                                } align="right"></ListItemText>}
                            </ListItem>
                        ))}
                    </List>
                    
                    <Fab color="primary" aria-label="user_add" onClick={addUser} style={{ marginLeft: '10px' }}><AddIcon/></Fab>
                    <Dialog open={open} onClose={handleClose}>
                        <DialogTitle>Start a groupchat</DialogTitle>
                        <DialogContent>
                        {/* Display selected users */}
                        <div style={{ marginTop: '16px' }}>
                            <strong>Selected Users:</strong>
                            <ul>
                            {selectedUsers.map((user) => (
                                <li key={user.id} onClick={() => handleUserRemove(user)} style={{ cursor: 'pointer', color: 'blue' }}>
                                {user.name} (Click to remove)
                                </li>
                            ))}
                            </ul>
                        </div>
                        {/* Search Input */}
                        <TextField
                            label="Search Users"
                            value={searchTerm} // Shows the current search term
                            onChange={(e) => setSearchTerm(e.target.value)} // Update search term
                            fullWidth
                            margin="normal"
                        />

                        {/* List of filtered users */}
                        <List>
                            {filteredUsers.map((user) => (
                            <ListItem button key={user.id} onClick={() => handleUserSelect(user)}>
                                <ListItemText primary={user.name} />
                            </ListItem>
                            ))}
                        </List>

                        
                        </DialogContent>
                        <div style={{ padding: '16px', textAlign: 'right' }}>
                        <Button onClick={handleOkClick} color="primary">
                            OK
                        </Button>
                        </div>
                    </Dialog>
                </Grid>
                
                <Grid item md={10} xs={12} >
                    <Grid container>
                        <Grid item md={12} xs={12} >
                            {message_title && (
                                <div align="center" style={{ backgroundColor: '#F6E05F', paddingRight: 5, borderRadius: 4 }}>
                                    <a href={'/products/' + product_slug}><h2 style={{ fontSize: 27, color: '#6675dc' }}>{message_title}</h2></a>
                                </div>
                            )}
                        </Grid>
                        <Grid item md={12} xs={12}>
                            <List className={classes.messageArea} id="messageArea">
                                {message_list && message_list.map(message => (
                                    message.is_send ? (
                                        <ListItem key={message.id}>
                                            <Grid container>
                                                <Grid item xs={12}>
                                                    <ListItem>
                                                        <ListItemText align="right"
                                                            primary={message.chat_detail}></ListItemText>
                                                    </ListItem>
                                                </Grid>
                                                <Grid item xs={12}>
                                                    <ListItemText align="right" secondary={changeTime(message.created_at)}></ListItemText>
                                                </Grid>
                                            </Grid>
                                        </ListItem>
                                    ) : (
                                            <ListItem key={message.id}>
                                                <Grid container>
                                                    <Grid item xs={12}>
                                                        <ListItem>
                                                            {/* <ListItemAvatar>
                                                    <Avatar className={classes.avatar}>
                                                        <Avatar alt="Cindy Baker"
                                                                src="https://material-ui.com/static/images/avatar/2.jpg"/>
                                                    </Avatar>
                                                </ListItemAvatar> */}
                                                            <ListItemText align="left" primary={message.chat_detail}></ListItemText>
                                                        </ListItem>

                                                    </Grid>
                                                    <Grid item xs={12}>
                                                        <ListItemText align="left" secondary={changeTime(message.created_at)}></ListItemText>
                                                    </Grid>
                                                </Grid>
                                            </ListItem>
                                        )
                                ))}

                            </List>
                            {cur_user != null && <Divider />}
                            {cur_user != null && <Grid container style={{ padding: '20px' }}>
                                <Grid item md={11} xs={10}>
                                    <TextField id="outlined-basic-email" label="Type Something" value={cur_message} fullWidth
                                        onKeyDown={handleKeyDown} onChange={e => setcur_message(e.target.value)} />
                                </Grid>
                                <Grid md={1} xs={2} align="right">
                                    <Fab color="primary" aria-label="add" onClick={sendMessage}><SendIcon /></Fab>
                                </Grid>
                            </Grid>}

                        </Grid>
                    </Grid>
                </Grid> </Grid>
        </div>
    );
}


function mapStateToProps(state) {
    /* cnt++;
    if (cnt === 3)
    { */
    /* console.log(state.chat.chat_list);
    var elem = document.querySelector("#root > div > div.px-6.min-h-screen > div > div.MuiPaper-root.MuiGrid-root.makeStyles-chatSection-15.MuiGrid-container.MuiPaper-elevation1.MuiPaper-rounded > div.MuiGrid-root.makeStyles-borderRight500-17.MuiGrid-item.MuiGrid-grid-xs-3 > ul:nth-child(4) > div:nth-child(1)");
    elem.click(); */
    //}

    return {
        chat_list: state.chat.chat_list,
    };
}

function mapDispatchToProps(dispatch) {
    return bindActionCreators({
        ...actionCreators,
    }, dispatch);
}

const ChatComponent = connect(
    mapStateToProps,
    mapDispatchToProps
)(Chat);

export default ChatComponent;