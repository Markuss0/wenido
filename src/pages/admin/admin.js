/* eslint-disable no-nested-ternary */
import React from 'react';
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/core/styles';
import List from '@material-ui/core/List';
import Link from '@material-ui/core/Link';
import ListItem from '@material-ui/core/ListItem';
import ListItemText from '@material-ui/core/ListItemText';
import Typography from '@material-ui/core/Typography';
import ExpandLess from '@material-ui/icons/ExpandLess';
import ExpandMore from '@material-ui/icons/ExpandMore';
import Breadcrumbs from '@material-ui/core/Breadcrumbs';
import { Route, MemoryRouter } from 'react-router';
import { Link as RouterLink } from 'react-router-dom';
import Grid from '@material-ui/core/Grid';
import { useSelector } from "react-redux";
import Users from './users';
import Products from './products';
import { Redirect } from "react-router-dom";
const breadcrumbNameMap = {
  '/users': 'Users',
//   '/inbox/important': 'Important',
  '/products': 'Products',
//   '/spam': 'Spam',
//   '/drafts': 'Drafts',
};

function ListItemLink(props) {
  const { to, open, ...other } = props;
  const primary = breadcrumbNameMap[to];

  return (
    <li>
      <ListItem button component={RouterLink} to={to} {...other}>
        <ListItemText primary={primary} />
        {open != null ? open ? <ExpandLess /> : <ExpandMore /> : null}
      </ListItem>
    </li>
  );
}

ListItemLink.propTypes = {
  open: PropTypes.bool,
  to: PropTypes.string.isRequired,
};

const useStyles = makeStyles((theme) => ({
  nav: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  root:{
    flexGrow: 1,
    marginTop:'1.5%'
  },
  lists: {
    backgroundColor: theme.palette.background.paper,
    marginTop: theme.spacing(1),
  },
  nested: {
    paddingLeft: theme.spacing(4),
  },
}));

const LinkRouter = (props) => <Link {...props} component={RouterLink} />;

export default function RouterBreadcrumbs() {
  const classes = useStyles();
  const [table_flg, setFlag] = React.useState(true);
  const {is_admin} = useSelector(state => state.auth);
  const handleClick = () => {
    setFlag(true);
  };
  const handleClick1 = () => {
    setFlag(false);
  };
  return (<>
    {is_admin === false && <Redirect to= '/'/>}
    
    <MemoryRouter initialEntries={['/inbox']} initialIndex={0}>
        <div className= {classes.root}>
            <Grid container spacing={1}>
                <Grid item xs={2}>
                <div className={classes.nav}>
                    <Route>
                    {({ location }) => {
                        const pathnames = location.pathname.split('/').filter((x) => x);

                        return (
                        <Breadcrumbs aria-label="breadcrumb">
                            <LinkRouter color="inherit" to="/">
                            Admin
                            </LinkRouter>
                            {pathnames.map((value, index) => {
                            const last = index === pathnames.length - 1;
                            const to = `/${pathnames.slice(0, index + 1).join('/')}`;

                            return last ? (
                                <Typography color="textPrimary" key={to}>
                                {breadcrumbNameMap[to]}
                                </Typography>
                            ) : (
                                <LinkRouter color="inherit" to={to} key={to}>
                                {breadcrumbNameMap[to]}
                                </LinkRouter>
                            );
                            })}
                        </Breadcrumbs>
                        );
                    }}
                    </Route>
                    <nav className={classes.lists} aria-label="mailbox folders">
                    <List>
                        {/* <ListItemLink to="/users" open={open} onClick={handleClick} />
                        <Collapse component="li" in={open} timeout="auto" unmountOnExit>
                        <List disablePadding>
                            <ListItemLink to="/inbox/important" className={classes.nested} />
                        </List>
                        </Collapse> */}
                        <ListItemLink to="/users" onClick={handleClick}/>
                        <ListItemLink to="/products" onClick = {handleClick1} />
                    </List>
                    </nav>
                </div>
                </Grid>
                <Grid item xs={10} >
                    {table_flg?<Users />:<Products />}
                </Grid>
            </Grid>
        </div>
    </MemoryRouter>
    </>
  );
}