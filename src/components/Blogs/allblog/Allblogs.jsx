import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getBlogs } from '../../../redux/toolkit/BlogSlice';
import { Box, Button, Card, CardActions, CardContent, CardMedia, Typography } from '@mui/material';
import { fetchBlogPic, fetchComments } from '../../../api/axiosInstance';
import DOMPurify from 'dompurify'; // Import DOMPurify
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Divider from '@mui/material/Divider';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import { Link } from 'react-router-dom';

const Allblogs = () => {
    const { isLoading, userData, error } = useSelector((state) => state.blogStore);
    const dispatch = useDispatch();


    useEffect(() => {
        dispatch(getBlogs());
    }, [dispatch]);

    return (
        <Box >
            {isLoading && <Typography>Loading...</Typography>}
            {error && <Typography color="error">{error}</Typography>}
            {!isLoading &&
                userData?.data?.map((usr) => {
                    const sanitizedText = DOMPurify.sanitize(usr.postText); // Sanitize postText

                    return (
                        <Box key={usr._id} sx={{ padding: "15px", display: "flex", justifyContent: "center" }}>

                            <List sx={{ width: '90%', bgcolor: 'background.paper', }}>
                                <ListItem alignItems="flex-start">
                                    <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'row', gap: 2, paddingLeft: "85px" }}>
                                        <ListItemAvatar >
                                            <Avatar sx={{ height: 140, width: "160px" }} src={fetchBlogPic(usr.photo)} />
                                        </ListItemAvatar>
                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                            <ListItemText

                                                secondary={
                                                    <React.Fragment>
                                                        <Typography gutterBottom variant="h5" component="div">
                                                            {usr.title}
                                                        </Typography>
                                                        <div
                                                            dangerouslySetInnerHTML={{ __html: sanitizedText }} // Render sanitized HTML
                                                            style={{ color: '#666', fontSize: '14px' }}
                                                        />
                                                    </React.Fragment>
                                                }
                                            />
                                            {/* <button onClick={()=>getBlogId(usr._id)}>Read more</button> */}
                                            <Link to={`/blogdetails/${usr._id}`}>
                                            <Button size="medium" sx={{ alignSelf: 'start' }} >Learn More</Button>
                                            </Link>
                                        </Box>
                                    </Box>
                                </ListItem>
                                <Divider variant="inset" component="li" />
                            </List>


                        </Box>
                    );
                })}
        </Box>
    );
};

export default Allblogs;
