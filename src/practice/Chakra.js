import { useState } from 'react';
import {
  Button,
  TextField,
  Stack,
  Box,
  Card,
  Grid,
  Typography,
  Select,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Switch,
  Chip,
  Divider,
  IconButton,
  Tooltip,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Paper,
  AppBar,
  Toolbar,
  Badge,
  Menu,
  MenuItem,
  ListItemIcon
} from '@mui/material';
import Logout from '@mui/icons-material/Logout'; 
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SettingsIcon from '@mui/icons-material/Settings';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
export function MuiPage(){
    const [value, setValue] = useState('');
    const [age, setAge] = useState('');
    const [checked, setChecked] = useState(false);
    const [gender, setGender] = useState('');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [switchOn, setSwitchOn] = useState(false);
    const [cartCount, setCartCOunt] = useState(3);
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const handleProfileClick = (event) =>{
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () =>{
        setAnchorEl(null);
    };
    const proucts = [
        { id: 1, name: '상품 A', price: '10,000원' },
        { id: 2, name: '상품 B', price: '20,000원' },
        { id: 3, name: '상품 C', price: '30,000원' },
        { id: 4, name: '상품 D', price: '40,000원' },
    ];
    const users = [
        { id: 1, name: '김철수', email: 'kim@example.com' },
        { id: 2, name: '이영희', email: 'lee@example.com' },
        { id: 3, name: '박민수', email: 'park@example.com' },
    ];
    const handleClear = () => {
        setValue('');
    };
    const handleDialogOpen = () => {
        setDialogOpen(true);
    }
    const handleDialogClose = () => {
        setDialogOpen(false);
    };
    const handleSnackbarOpen = () => {
        setSnackbarOpen(true);
    }
    const handleSnackbarClose = () => {
        setSnackbarOpen(false);
    }
    const handleAddToCart = () => {
        setCartCOunt(cartCount+1);
        handleSnackbarOpen();
    };
    return(
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static" sx={{mb: 3}}>
                <Toolbar>
                    <Typography variant='h6' component="div" sx={{ flexGrow: 1 }}>
                        MUI 컴포넌트 연습장
                    </Typography>
                    <Tooltip title="알림">
                        <IconButton color="inherit">
                            <Badge badgeContent={cartCount} color='error'>
                                <NotificationsIcon/>
                            </Badge>
                        </IconButton>
                    </Tooltip>
                </Toolbar>
            </AppBar>
        </Box>
    )
}